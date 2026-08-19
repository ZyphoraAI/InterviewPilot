import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Laptop, Menu, X, ArrowRight, LayoutDashboard, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { ThemeMode } from '../../types';

interface NavbarProps {
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onNavigateToDashboard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onNavigateToDashboard }) => {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'product' | 'how-it-works' | 'pricing' | 'resources'>('product');
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const scrollToSection = (id: string, sectionKey?: 'product' | 'how-it-works' | 'pricing' | 'resources') => {
    setMobileMenuOpen(false);
    if (sectionKey) setActiveSection(sectionKey);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'border-b border-[#e5e7eb] dark:border-[#30363d] bg-white/95 dark:bg-[#161b22]/95 backdrop-blur-md shadow-xs'
          : 'border-b border-[#e5e7eb]/80 dark:border-[#30363d]/80 bg-[#f8f9fa]/90 dark:bg-[#0d1117]/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand Logo & Nav Links */}
        <div className="flex items-center gap-8 lg:gap-10">
          <a
            href="#"
            className="text-[20px] font-bold tracking-tight text-[#3525cd] dark:text-[#c3c0ff] hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <span>InterviewPilot</span>
          </a>

          {/* Desktop Navigation Links (Stitch Design) */}
          <nav className="hidden md:flex items-center gap-7 text-[14px]">
            <button
              onClick={() => scrollToSection('hero', 'product')}
              className={`pb-1 text-[14px] font-medium transition-colors cursor-pointer ${
                activeSection === 'product'
                  ? 'text-[#3525cd] dark:text-[#c3c0ff] font-bold border-b-2 border-[#3525cd] dark:border-[#c3c0ff]'
                  : 'text-[#464555] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff]'
              }`}
            >
              Product
            </button>
            <button
              onClick={() => scrollToSection('how-it-works', 'how-it-works')}
              className={`pb-1 text-[14px] font-medium transition-colors cursor-pointer ${
                activeSection === 'how-it-works'
                  ? 'text-[#3525cd] dark:text-[#c3c0ff] font-bold border-b-2 border-[#3525cd] dark:border-[#c3c0ff]'
                  : 'text-[#464555] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff]'
              }`}
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection('pricing', 'pricing')}
              className={`pb-1 text-[14px] font-medium transition-colors cursor-pointer ${
                activeSection === 'pricing'
                  ? 'text-[#3525cd] dark:text-[#c3c0ff] font-bold border-b-2 border-[#3525cd] dark:border-[#c3c0ff]'
                  : 'text-[#464555] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff]'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('resources', 'resources')}
              className={`pb-1 text-[14px] font-medium transition-colors cursor-pointer ${
                activeSection === 'resources'
                  ? 'text-[#3525cd] dark:text-[#c3c0ff] font-bold border-b-2 border-[#3525cd] dark:border-[#c3c0ff]'
                  : 'text-[#464555] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff]'
              }`}
            >
              Resources
            </button>
          </nav>
        </div>

        {/* Right: Auth CTAs & Theme */}
        <div className="flex items-center gap-3">
          {/* Theme Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="p-2 rounded-lg text-[#596374] dark:text-[#8b949e] hover:text-[#191c1d] dark:hover:text-white hover:bg-[#edeeef] dark:hover:bg-[#21262d] transition-all cursor-pointer"
              title={`Theme: ${theme}`}
              aria-label="Theme selector"
            >
              {resolvedTheme === 'dark' ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </button>

            {themeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-[#161b22] border border-[#e5e7eb] dark:border-[#30363d] rounded-lg shadow-lg p-1.5 z-50 space-y-0.5 animate-fadeIn">
                {[
                  { id: 'light', label: 'Light', icon: Sun },
                  { id: 'dark', label: 'Dark', icon: Moon },
                  { id: 'system', label: 'System', icon: Laptop }
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setTheme(item.id as ThemeMode);
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#e2dfff] dark:bg-[#3525cd]/30 text-[#3525cd] dark:text-[#c3c0ff] font-semibold'
                          : 'text-[#464555] dark:text-[#8b949e] hover:bg-[#f3f4f5] dark:hover:bg-[#21262d]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#3525cd] dark:text-[#c3c0ff]' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#3525cd] dark:text-[#c3c0ff]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <button
              onClick={onNavigateToDashboard}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-[14px] font-medium text-white bg-[#3525cd] hover:bg-[#2a1da6] transition-all cursor-pointer shadow-xs"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard ({user?.name.split(' ')[0]})</span>
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => onOpenAuth('login')}
                className="hidden sm:block text-[14px] font-medium text-[#464555] dark:text-[#8b949e] hover:text-[#3525cd] dark:hover:text-[#c3c0ff] px-2 py-2 transition-colors cursor-pointer"
              >
                Log In
              </button>
              <button
                onClick={() => onOpenAuth('register')}
                className="bg-[#3525cd] text-white text-[14px] font-medium px-4 py-2 rounded-lg hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-xs hover:shadow-sm cursor-pointer"
              >
                Get Started
              </button>
            </div>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#464555] dark:text-[#8b949e] hover:bg-[#edeeef] dark:hover:bg-[#21262d]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#e5e7eb] dark:border-[#30363d] bg-white dark:bg-[#161b22] px-6 py-4 space-y-3">
          <button
            onClick={() => scrollToSection('hero', 'product')}
            className="block w-full text-left py-2 text-sm font-medium text-[#191c1d] dark:text-white"
          >
            Product
          </button>
          <button
            onClick={() => scrollToSection('how-it-works', 'how-it-works')}
            className="block w-full text-left py-2 text-sm font-medium text-[#191c1d] dark:text-white"
          >
            How it works
          </button>
          <button
            onClick={() => scrollToSection('pricing', 'pricing')}
            className="block w-full text-left py-2 text-sm font-medium text-[#191c1d] dark:text-white"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollToSection('resources', 'resources')}
            className="block w-full text-left py-2 text-sm font-medium text-[#191c1d] dark:text-white"
          >
            Resources
          </button>

          <div className="pt-3 border-t border-[#e5e7eb] dark:border-[#30363d] flex flex-col gap-2">
            {isAuthenticated ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToDashboard?.();
                }}
                className="w-full py-2.5 rounded-lg font-medium text-sm text-white bg-[#3525cd] text-center"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('login');
                  }}
                  className="w-full py-2 rounded-lg font-medium text-sm text-[#191c1d] dark:text-white border border-[#e5e7eb] dark:border-[#30363d] text-center"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth('register');
                  }}
                  className="w-full py-2.5 rounded-lg font-medium text-sm text-white bg-[#3525cd] text-center"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

