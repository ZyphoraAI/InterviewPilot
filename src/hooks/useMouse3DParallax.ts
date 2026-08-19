import { useEffect, useRef, useCallback } from 'react';

export interface Mouse3DParallaxOptions {
  /** Maximum rotation angle in degrees along X axis (tilts up/down). Default: 3.5 */
  maxRotateX?: number;
  /** Maximum rotation angle in degrees along Y axis (tilts left/right). Default: 4.5 */
  maxRotateY?: number;
  /** Maximum lateral translation in pixels for the main body. Default: 8 */
  maxTranslateX?: number;
  /** Maximum vertical translation in pixels for the main body. Default: 8 */
  maxTranslateY?: number;
  /** Perspective depth in pixels. Default: 1200 */
  perspective?: number;
  /** Interpolation lerp smoothing factor (0.01 to 0.2). Lower = smoother/heavier. Default: 0.08 */
  lerpFactor?: number;
  /** Optional scale boost on hover. Default: 1.012 */
  hoverScale?: number;
  /** Base translation multiplier for child layers with [data-depth]. Default: 14 */
  layerTranslationFactor?: number;
  /** Whether to enable multi-layer depth tracking for child nodes. Default: true */
  enableMultiLayer?: boolean;
  /** Whether to disable the effect explicitly. Default: false */
  disabled?: boolean;
}

export function useMouse3DParallax<
  C extends HTMLElement = HTMLDivElement,
  T extends HTMLElement = HTMLDivElement
>(options: Mouse3DParallaxOptions = {}) {
  const {
    maxRotateX = 3.5,
    maxRotateY = 4.5,
    maxTranslateX = 8,
    maxTranslateY = 8,
    perspective = 1200,
    lerpFactor = 0.08,
    hoverScale = 1.012,
    layerTranslationFactor = 14,
    enableMultiLayer = true,
    disabled = false
  } = options;

  const containerRef = useRef<C | null>(null);
  const targetRef = useRef<T | null>(null);

  // Targets and interpolated values (-1 to +1 normalized)
  const targetXRef = useRef<number>(0);
  const targetYRef = useRef<number>(0);
  const currentXRef = useRef<number>(0);
  const currentYRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const currentScaleRef = useRef<number>(1);
  const targetScaleRef = useRef<number>(1);

  const rafIdRef = useRef<number | null>(null);
  const isRunningRef = useRef<boolean>(false);

  // Cache child layer elements to avoid continuous DOM queries
  const layersCacheRef = useRef<{ element: HTMLElement; depth: number }[]>([]);

  const refreshLayers = useCallback(() => {
    if (!enableMultiLayer || !targetRef.current) {
      layersCacheRef.current = [];
      return;
    }
    const elements = targetRef.current.querySelectorAll<HTMLElement>('[data-depth], [data-parallax-depth]');
    const layers: { element: HTMLElement; depth: number }[] = [];
    elements.forEach((el) => {
      const rawDepth = el.getAttribute('data-depth') || el.getAttribute('data-parallax-depth') || '0.5';
      const depth = parseFloat(rawDepth);
      if (!isNaN(depth)) {
        layers.push({ element: el, depth });
        el.style.willChange = 'transform';
        el.style.transformStyle = 'preserve-3d';
      }
    });
    layersCacheRef.current = layers;
  }, [enableMultiLayer]);

  // Apply transform directly to DOM elements avoiding React render cycles and layout reflows
  const renderFrame = useCallback(() => {
    const targetEl = targetRef.current;
    if (!targetEl) {
      isRunningRef.current = false;
      return;
    }

    // Lerp towards target normalized mouse position
    const dx = targetXRef.current - currentXRef.current;
    const dy = targetYRef.current - currentYRef.current;
    const ds = targetScaleRef.current - currentScaleRef.current;

    currentXRef.current += dx * lerpFactor;
    currentYRef.current += dy * lerpFactor;
    currentScaleRef.current += ds * lerpFactor;

    const curX = currentXRef.current;
    const curY = currentYRef.current;
    const curScale = currentScaleRef.current;

    // Invert dy for natural intuitive tilt (moving mouse up tilts top towards user)
    const rotX = -curY * maxRotateX;
    const rotY = curX * maxRotateY;
    const transX = curX * maxTranslateX;
    const transY = curY * maxTranslateY;

    // Apply hardware-accelerated 3D transform to main target
    targetEl.style.transform = `perspective(${perspective}px) translate3d(${transX.toFixed(2)}px, ${transY.toFixed(2)}px, 0px) rotateX(${rotX.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg) scale3d(${curScale.toFixed(4)}, ${curScale.toFixed(4)}, 1)`;

    // Apply differential parallax translation to internal depth layers
    if (enableMultiLayer && layersCacheRef.current.length > 0) {
      const layers = layersCacheRef.current;
      for (let i = 0; i < layers.length; i++) {
        const item = layers[i];
        if (item.element) {
          const lX = curX * layerTranslationFactor * item.depth;
          const lY = curY * layerTranslationFactor * item.depth;
          const lZ = item.depth * 20; // 3D optical Z-offset
          item.element.style.transform = `translate3d(${lX.toFixed(2)}px, ${lY.toFixed(2)}px, ${lZ.toFixed(1)}px)`;
        }
      }
    }

    // Check if still moving noticeably
    const isMoving =
      Math.abs(dx) > 0.0003 ||
      Math.abs(dy) > 0.0003 ||
      Math.abs(ds) > 0.0003;

    if (isMoving || isHoveredRef.current) {
      rafIdRef.current = requestAnimationFrame(renderFrame);
    } else {
      // Snap to neutral rest position and stop RAF loop to conserve 100% CPU
      if (!isHoveredRef.current) {
        currentXRef.current = 0;
        currentYRef.current = 0;
        currentScaleRef.current = 1;
        targetEl.style.transform = `perspective(${perspective}px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;

        if (enableMultiLayer && layersCacheRef.current.length > 0) {
          const layers = layersCacheRef.current;
          for (let i = 0; i < layers.length; i++) {
            if (layers[i].element) {
              layers[i].element.style.transform = 'translate3d(0px, 0px, 0px)';
            }
          }
        }
      }
      isRunningRef.current = false;
      rafIdRef.current = null;
    }
  }, [
    maxRotateX,
    maxRotateY,
    maxTranslateX,
    maxTranslateY,
    perspective,
    lerpFactor,
    layerTranslationFactor,
    enableMultiLayer
  ]);

  const startLoop = useCallback(() => {
    if (!isRunningRef.current) {
      isRunningRef.current = true;
      rafIdRef.current = requestAnimationFrame(renderFrame);
    }
  }, [renderFrame]);

  useEffect(() => {
    // Check user preference for reduced motion or non-hover/touch device
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Check if device supports true mouse hover
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (disabled || prefersReducedMotion || !isFinePointer) {
      if (targetRef.current) {
        targetRef.current.style.transform = '';
      }
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // Initial layer cache
    refreshLayers();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      // Calculate normalized coordinates (-1 to +1) relative to container center
      const rawX = (e.clientX - rect.left) / rect.width;
      const rawY = (e.clientY - rect.top) / rect.height;

      const normX = Math.max(-1, Math.min(1, (rawX - 0.5) * 2));
      const normY = Math.max(-1, Math.min(1, (rawY - 0.5) * 2));

      targetXRef.current = normX;
      targetYRef.current = normY;
      isHoveredRef.current = true;
      targetScaleRef.current = hoverScale;

      startLoop();
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      targetScaleRef.current = hoverScale;
      refreshLayers();
      startLoop();
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      targetXRef.current = 0;
      targetYRef.current = 0;
      targetScaleRef.current = 1;
      startLoop();
    };

    const handleWindowBlur = () => {
      handleMouseLeave();
    };

    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('blur', handleWindowBlur);

    // Set hardware-acceleration styles
    if (targetRef.current) {
      targetRef.current.style.willChange = 'transform';
      targetRef.current.style.transformStyle = 'preserve-3d';
    }

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);

      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (targetRef.current) {
        targetRef.current.style.willChange = '';
        targetRef.current.style.transform = '';
      }
      if (layersCacheRef.current.length > 0) {
        layersCacheRef.current.forEach(({ element }) => {
          if (element) {
            element.style.willChange = '';
            element.style.transform = '';
          }
        });
      }
    };
  }, [disabled, hoverScale, refreshLayers, startLoop]);

  return {
    containerRef,
    targetRef,
    refreshLayers
  };
}
