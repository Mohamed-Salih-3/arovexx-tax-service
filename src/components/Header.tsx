import { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo.tsx';
import { Menu, X, ArrowRight, Phone, MessageSquare } from 'lucide-react';
import { COMPANY_CONFIG } from '../data/companyConfig.ts';

export type PageId = 'home' | 'about' | 'services' | 'resources' | 'contact';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, targetServiceId?: string) => void;
  onOpenConsultation: (preselectedService?: string) => void;
}

export function Header({ currentPage, onNavigate, onOpenConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [navDims, setNavDims] = useState<{ w: number; h: number }>({ w: 460, h: 42 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update container dimensions for pixel-perfect SVG viewBox
  useEffect(() => {
    const updateDims = () => {
      if (navContainerRef.current) {
        const rect = navContainerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setNavDims({
            w: Math.round(rect.width),
            h: Math.round(rect.height),
          });
        }
      }
    };

    updateDims();
    window.addEventListener('resize', updateDims);
    const timer = setTimeout(updateDims, 120);

    return () => {
      window.removeEventListener('resize', updateDims);
      clearTimeout(timer);
    };
  }, []);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'resources', label: 'Resources' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate SVG stroke-dasharray & stroke-dashoffset for animated gold outline
  const getDashProps = () => {
    if (hoveredIndex === null) {
      // Default idle state from Uiverse.io concept: segmented gold dashes
      return {
        dashArray: '0 0 10 40 10 40',
        dashOffset: 5,
      };
    }

    const container = navContainerRef.current;
    const button = buttonRefs.current[hoveredIndex];

    // Responsive fallback presets for 5 items
    const presets = [
      '0 1.5 6.5 77.5 6.5 8',
      '0 9.5 7.5 58.5 7.5 17',
      '0 18.5 7.5 40.5 7.5 26',
      '0 27.5 8.0 21.5 8.0 35',
      '0 36.5 6.5 6.5 6.5 44',
    ];

    if (!container || !button) {
      return {
        dashArray: presets[hoveredIndex] || '0 0 10 40 10 40',
        dashOffset: 0,
      };
    }

    const cRect = container.getBoundingClientRect();
    const bRect = button.getBoundingClientRect();

    const W = cRect.width;
    const H = cRect.height;
    const R = H / 2;
    const straightW = Math.max(1, W - 2 * R);
    const curveLen = Math.PI * R;
    const totalP = 2 * straightW + 2 * curveLen;

    const btnLeft = bRect.left - cRect.left;
    const btnWidth = bRect.width;

    // Top dash: starts along top edge framing the hovered button
    const topStart = Math.max(0, btnLeft - R * 0.25);
    const topStartUnits = Math.max(0, (topStart / totalP) * 100);
    const topLenUnits = Math.max(5, (btnWidth / totalP) * 100);

    // Bottom dash: starts along bottom edge directly opposite beneath the hovered button
    const rightDist = Math.max(0, W - (btnLeft + btnWidth + R * 0.25));
    const bottomStart = straightW + curveLen + rightDist;
    const bottomStartUnits = (bottomStart / totalP) * 100;
    const bottomLenUnits = topLenUnits;

    const gap1 = Math.max(1, bottomStartUnits - (topStartUnits + topLenUnits));
    const gap2 = Math.max(1, 100 - (bottomStartUnits + bottomLenUnits) + topStartUnits);

    return {
      dashArray: `0 ${topStartUnits.toFixed(1)} ${topLenUnits.toFixed(1)} ${gap1.toFixed(1)} ${bottomLenUnits.toFixed(1)} ${gap2.toFixed(1)}`,
      dashOffset: 0,
    };
  };

  const { dashArray: currentDashArray, dashOffset: currentDashOffset } = getDashProps();

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
          : 'bg-white border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar 3-Zone Contract: Brand — Links — Primary Action */}
        <div className="flex items-center justify-between gap-6 anim-fade-in-down">
          
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg shrink-0 cursor-pointer"
            aria-label="Arovexx Tax Service Homepage"
          >
            <Logo />
          </button>

          {/* Zone 2: 5 Navigation Links with Animated Gold SVG Outline */}
          <nav 
            className="hidden md:flex items-center justify-center"
            aria-label="Main Navigation"
          >
            <div
              ref={navContainerRef}
              className="arovexx-nav-wrapper"
              onMouseLeave={() => setHoveredIndex(null)}
              data-hovered-index={hoveredIndex !== null ? hoveredIndex : undefined}
            >
              {navLinks.map((link, idx) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    ref={(el) => { buttonRefs.current[idx] = el; }}
                    onClick={() => handleNavClick(link.id)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    className={`arovexx-nav-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span 
                        aria-hidden="true" 
                        className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-blue-600 rounded-full" 
                      />
                    )}
                  </button>
                );
              })}

              {/* Animated Gold SVG Outline (Uiverse.io gohar_7145 concept) */}
              <svg
                className="arovexx-nav-outline"
                viewBox={`0 0 ${navDims.w} ${navDims.h}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect
                  className={`arovexx-nav-rect ${hoveredIndex === null ? 'idle' : ''}`}
                  x="1.2"
                  y="1.2"
                  width={Math.max(10, navDims.w - 2.4)}
                  height={Math.max(10, navDims.h - 2.4)}
                  rx={Math.max(8, (navDims.h - 2.4) / 2)}
                  ry={Math.max(8, (navDims.h - 2.4) / 2)}
                  pathLength="100"
                  style={{
                    strokeDasharray: currentDashArray,
                    strokeDashoffset: currentDashOffset,
                  }}
                />
              </svg>
            </div>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl shadow-sm hover:shadow transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Get a Consultation</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => onOpenConsultation()}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition cursor-pointer"
            >
              Consult
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {/* Mobile Menu Header Branding with Official Logo */}
            <div className="pb-3 mb-2 border-b border-slate-100 flex items-center justify-between">
              <button
                onClick={() => handleNavClick('home')}
                className="text-left cursor-pointer focus:outline-none"
                aria-label="Arovexx Tax Service Homepage"
              >
                <Logo />
              </button>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Navigation</span>
            </div>

            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-blue-50/90 text-blue-700 font-semibold border-l-4 border-[#e4ae0b]'
                      : 'text-slate-700 hover:bg-amber-50/50 hover:text-slate-900'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#e4ae0b]" aria-hidden="true" />
                  )}
                </button>
              );
            })}

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition"
              >
                <span>Get a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-around pt-2 text-xs text-slate-600">
                <a
                  href={`tel:${COMPANY_CONFIG.phoneRaw}`}
                  className="flex items-center gap-1.5 hover:text-blue-600 py-1"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call Us</span>
                </a>
                <span className="text-slate-300">|</span>
                <a
                  href={`https://wa.me/${COMPANY_CONFIG.whatsappClean}?text=${encodeURIComponent(
                    'New Enquiry — Arovexx Tax Service\n\nMessage: Hello, I would like to enquire about your tax and compliance services.\n\nSource: Arovexx Tax Service Website'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-emerald-600 py-1"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
