import { useState, useEffect } from 'react';
import { PageRoute, ModalType } from '../types';
import { SITE_INFO } from '../data/siteData';
import { pathOf } from '../routes';
import { Menu, X, Heart, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenModal: (type: ModalType) => void;
}

export function Header({ currentPage, onNavigate, onOpenModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Programs', page: 'programs' },
    { label: 'Get Involved', page: 'get-involved' },
    { label: 'Contact', page: 'contact' },
    { label: 'Donation', page: 'donation' },
    { label: 'Blog', page: 'blogs' },
  ];

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="site-header"
      className={`sticky top-0 z-50 transition-all duration-200 bg-[#FAF8F4]/95 backdrop-blur-md ${
        scrolled ? 'shadow-sm border-b border-[#E2DCCE]' : 'border-b border-stone-200/50'
      }`}
    >
      {/* Top micro bar with contact info */}
      <div className="bg-[#0791AE] text-[#FAF8F4] text-xs py-1.5 px-4 sm:px-8 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[13px] tracking-wide">
            <span className="hidden sm:inline font-medium">Nonprofit 501(c)(3) Organization | Central Florida</span>
            <span className="sm:hidden font-medium">Deltona, Central Florida</span>
          </div>
          <div className="flex items-center gap-4 text-[13px]">
            <a
              href={`tel:${SITE_INFO.phonePrimary.replace(/[^\d]/g, "")}`}
              className="flex items-center gap-1.5 hover:text-[#FAF8F4]/80 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{SITE_INFO.phonePrimary}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#FAF8F4]/80 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <a
            href="/"
            id="nav-brand-logo"
            onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
            className="flex items-center text-left focus:outline-none focus:ring-2 focus:ring-[#0791AE]/30 rounded-lg p-1 transition-transform active:scale-95"
            aria-label="TOLA Solutions Home"
          >
            {logoError ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0791AE] flex items-center justify-center text-white font-serif font-bold text-xl shadow-xs">
                  T
                </div>
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#0791AE] leading-none">
                    TOLA Solutions
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-stone-500 mt-1">
                    Empowering Youth
                  </span>
                </div>
              </div>
            ) : (
              <img
                src={SITE_INFO.logoUrl}
                alt="TOLA Solutions logo"
                className="h-12 md:h-16 w-auto object-contain max-w-[240px] md:max-w-[320px]"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
              />
            )}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  href={pathOf(link.page)}
                  key={link.page}
                  id={`nav-link-${link.page}`}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.page); }}
                  className={`px-3 py-2 rounded-md text-base font-medium tracking-wide transition-colors relative ${
                    isActive
                      ? 'text-[#0791AE] font-bold'
                      : 'text-[#0791AE]/80 hover:text-[#0791AE] hover:bg-teal-50/50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#D2A933] rounded-full" />
                  )}
                </a>
              );
            })}

            {/* Header Donate Button - Opens in-site modal */}
            <div className="ml-3 pl-3 border-l border-stone-300">
              <button
                id="nav-donate-cta"
                type="button"
                onClick={() => onOpenModal('donate')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#FAF8F4] bg-[#D2A933] hover:bg-[#b89025] active:scale-95 shadow-sm transition-all cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Donate</span>
              </button>
            </div>
          </nav>

          {/* Mobile Actions: Donate + Hamburger button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-header-donate-cta"
              type="button"
              onClick={() => onOpenModal('donate')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#FAF8F4] bg-[#D2A933] shadow-xs active:scale-95 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>Donate</span>
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-[#0791AE] hover:bg-stone-200/50 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-stone-200 bg-[#FAF8F4] px-4 pt-3 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-200"
        >
          {navLinks.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <a
                href={pathOf(link.page)}
                key={link.page}
                id={`mobile-nav-${link.page}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.page); }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-lg font-medium flex items-center justify-between transition-colors ${
                  isActive
                    ? 'bg-[#0791AE]/10 text-[#0791AE] font-bold'
                    : 'text-[#0791AE] hover:bg-stone-100'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#D2A933]" />}
              </a>
            );
          })}

          <div className="pt-4 border-t border-stone-200 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('volunteer');
              }}
              className="w-full py-3 rounded-xl font-bold text-center text-[#FAF8F4] bg-[#49B7C9] hover:bg-[#0791AE] transition-colors cursor-pointer"
            >
              Volunteer With Us
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal('donate');
              }}
              className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 text-center text-[#FAF8F4] bg-[#D2A933] hover:bg-[#b89025] transition-colors shadow-sm cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate via Zeffy</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
