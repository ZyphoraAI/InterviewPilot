import React, { ReactNode } from 'react';
import { useMouse3DParallax, Mouse3DParallaxOptions } from '../../hooks/useMouse3DParallax';

interface ParallaxContainerProps extends Mouse3DParallaxOptions {
  children: ReactNode;
  className?: string;
  cardClassName?: string;
  id?: string;
}

export const ParallaxContainer: React.FC<ParallaxContainerProps> = ({
  children,
  className = '',
  cardClassName = '',
  id,
  maxRotateX = 3.5,
  maxRotateY = 4.5,
  maxTranslateX = 6,
  maxTranslateY = 6,
  perspective = 1200,
  lerpFactor = 0.08,
  hoverScale = 1.012,
  layerTranslationFactor = 12,
  enableMultiLayer = true,
  disabled = false
}) => {
  const { containerRef, targetRef } = useMouse3DParallax<HTMLDivElement, HTMLDivElement>({
    maxRotateX,
    maxRotateY,
    maxTranslateX,
    maxTranslateY,
    perspective,
    lerpFactor,
    hoverScale,
    layerTranslationFactor,
    enableMultiLayer,
    disabled
  });

  return (
    <div
      ref={containerRef}
      id={id}
      className={`relative [perspective:1200px] ${className}`}
    >
      <div
        ref={targetRef}
        className={`w-full transition-shadow duration-300 [transform-style:preserve-3d] ${cardClassName}`}
      >
        {children}
      </div>
    </div>
  );
};
