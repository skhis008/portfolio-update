import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Menu, X } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useClipboard } from '../../hooks/useClipboard';
import { onLenisScroll } from '../../hooks/useLenisSmoothScroll';
import { profileData } from '../../data/portfolioData';
import { BrandLogo } from '../common/BrandLogo';

interface NavbarThemeConfig {
  headerBgScrolled: string;
  headerBorderScrolled: string;
  headerShadowScrolled: string;
  themeMode: 'light' | 'dark';
  navContainerBg: string;
  navContainerBorder: string;
  navContainerShadow: string;
  activePillBg: string;
  activePillBorder: string;
  activePillShadow: string;
  activePillDot?: string;
  activeTextColor: string;
  inactiveTextColor: string;
  inactiveHoverText: string;
  emailBtnBg: string;
  emailBtnBorder: string;
  emailBtnText: string;
  emailIconColor: string;
  mobileMenuBg: string;
  mobileMenuBorder: string;
}

const sectionThemes: Record<string, NavbarThemeConfig> = {
  hero: {
    headerBgScrolled: 'bg-[#131C2E]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#38BDF8]/40',
    headerShadowScrolled: 'shadow-[0_8px_32px_rgba(56,189,248,0.35)]',
    themeMode: 'dark',
    navContainerBg: 'bg-white/15 hover:bg-white/20',
    navContainerBorder: 'border-white/30',
    navContainerShadow: 'shadow-[0_4px_24px_rgba(56,189,248,0.2)]',
    activePillBg: 'bg-white/25',
    activePillBorder: 'border-white/40',
    activePillShadow: 'shadow-inner',
    activePillDot: 'bg-[#38BDF8] shadow-[0_0_6px_#0B1120]',
    activeTextColor: 'text-white font-black',
    inactiveTextColor: 'text-white/80',
    inactiveHoverText: 'hover:text-white',
    emailBtnBg: 'bg-white/15 hover:bg-white/25',
    emailBtnBorder: 'border-white/30 hover:border-[#38BDF8]',
    emailBtnText: 'text-white',
    emailIconColor: 'text-[#CBD5E1]',
    mobileMenuBg: 'bg-[#131C2E]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#38BDF8]/40'
  },
  about: {
    headerBgScrolled: 'bg-[#18253D]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#E2E8F0]/20',
    headerShadowScrolled: 'shadow-[0_8px_24px_rgba(11,17,32,0.08)]',
    themeMode: 'light',
    navContainerBg: 'bg-[#E2E8F0]/8 hover:bg-[#E2E8F0]/12',
    navContainerBorder: 'border-[#E2E8F0]/25',
    navContainerShadow: 'shadow-[0_4px_16px_rgba(11,17,32,0.06)]',
    activePillBg: 'bg-[#7DD3FC]',
    activePillBorder: 'border-2 border-[#E2E8F0]',
    activePillShadow: 'shadow-[2px_2px_0px_#0B1120]',
    activePillDot: 'bg-[#0B1120] shadow-none',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-[#CBD5E1]',
    inactiveHoverText: 'hover:text-[#E2E8F0]',
    emailBtnBg: 'bg-[#131C2E] hover:bg-[#18253D]',
    emailBtnBorder: 'border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120]',
    emailBtnText: 'text-[#E2E8F0] font-bold',
    emailIconColor: 'text-[#94A3B8]',
    mobileMenuBg: 'bg-[#18253D]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#E2E8F0]/25'
  },
  projects: {
    headerBgScrolled: 'bg-[#1E3A5F]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#38BDF8]/40',
    headerShadowScrolled: 'shadow-[0_8px_32px_rgba(30,58,95,0.45)]',
    themeMode: 'dark',
    navContainerBg: 'bg-white/15 hover:bg-white/20',
    navContainerBorder: 'border-white/30',
    navContainerShadow: 'shadow-[0_4px_24px_rgba(56,189,248,0.25)]',
    activePillBg: 'bg-[#38BDF8]',
    activePillBorder: 'border-2 border-[#38BDF8]/80',
    activePillShadow: 'shadow-[0_0_12px_rgba(56,189,248,0.4)]',
    activePillDot: 'bg-[#38BDF8] shadow-[0_0_8px_#0B1120]',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-[#CBD5E1]/80',
    inactiveHoverText: 'hover:text-white',
    emailBtnBg: 'bg-white/15 hover:bg-white/25',
    emailBtnBorder: 'border-white/30 hover:border-[#38BDF8]',
    emailBtnText: 'text-white',
    emailIconColor: 'text-[#38BDF8]',
    mobileMenuBg: 'bg-[#1E3A5F]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#38BDF8]/40'
  },
  stack: {
    headerBgScrolled: 'bg-[#18253D]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#E2E8F0]/20',
    headerShadowScrolled: 'shadow-[0_8px_24px_rgba(11,17,32,0.08)]',
    themeMode: 'light',
    navContainerBg: 'bg-[#E2E8F0]/8 hover:bg-[#E2E8F0]/12',
    navContainerBorder: 'border-[#E2E8F0]/25',
    navContainerShadow: 'shadow-[0_4px_16px_rgba(11,17,32,0.06)]',
    activePillBg: 'bg-[#7DD3FC]',
    activePillBorder: 'border-2 border-[#E2E8F0]',
    activePillShadow: 'shadow-[2px_2px_0px_#0B1120]',
    activePillDot: 'bg-[#0B1120] shadow-none',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-[#CBD5E1]',
    inactiveHoverText: 'hover:text-[#E2E8F0]',
    emailBtnBg: 'bg-[#131C2E] hover:bg-[#18253D]',
    emailBtnBorder: 'border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120]',
    emailBtnText: 'text-[#E2E8F0] font-bold',
    emailIconColor: 'text-[#94A3B8]',
    mobileMenuBg: 'bg-[#18253D]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#E2E8F0]/25'
  },
  activity: {
    headerBgScrolled: 'bg-[#162033]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#E2E8F0]/20',
    headerShadowScrolled: 'shadow-[0_8px_24px_rgba(11,17,32,0.1)]',
    themeMode: 'light',
    navContainerBg: 'bg-[#E2E8F0]/8 hover:bg-[#E2E8F0]/12',
    navContainerBorder: 'border-[#E2E8F0]/25',
    navContainerShadow: 'shadow-[0_4px_16px_rgba(11,17,32,0.08)]',
    activePillBg: 'bg-[#7DD3FC]',
    activePillBorder: 'border-2 border-[#E2E8F0]',
    activePillShadow: 'shadow-[2px_2px_0px_#0B1120]',
    activePillDot: 'bg-[#0B1120] shadow-none',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-[#CBD5E1]',
    inactiveHoverText: 'hover:text-[#E2E8F0]',
    emailBtnBg: 'bg-[#131C2E] hover:bg-[#1E3050]',
    emailBtnBorder: 'border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120]',
    emailBtnText: 'text-[#E2E8F0] font-bold',
    emailIconColor: 'text-[#7DD3FC]',
    mobileMenuBg: 'bg-[#162033]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#E2E8F0]/25'
  },
  journey: {
    headerBgScrolled: 'bg-[#162033]/95 backdrop-blur-md',
    headerBorderScrolled: 'border-[#38BDF8]/45',
    headerShadowScrolled: 'shadow-[0_8px_32px_rgba(56,189,248,0.4)]',
    themeMode: 'dark',
    navContainerBg: 'bg-white/15 hover:bg-white/20',
    navContainerBorder: 'border-white/30',
    navContainerShadow: 'shadow-[0_4px_24px_rgba(56,189,248,0.25)]',
    activePillBg: 'bg-[#7DD3FC]',
    activePillBorder: 'border-2 border-[#E2E8F0]',
    activePillShadow: 'shadow-[2px_2px_0px_#0B1120]',
    activePillDot: 'bg-[#0B1120] shadow-none',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-white/85',
    inactiveHoverText: 'hover:text-white',
    emailBtnBg: 'bg-white/15 hover:bg-white/25',
    emailBtnBorder: 'border-white/30 hover:border-[#38BDF8]',
    emailBtnText: 'text-white',
    emailIconColor: 'text-[#CBD5E1]',
    mobileMenuBg: 'bg-[#162033]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#38BDF8]/45'
  },
  contact: {
    headerBgScrolled: 'bg-[#1E3A5F]/92 backdrop-blur-md',
    headerBorderScrolled: 'border-[#38BDF8]/40',
    headerShadowScrolled: 'shadow-[0_8px_32px_rgba(30,58,95,0.5)]',
    themeMode: 'dark',
    navContainerBg: 'bg-white/15 hover:bg-white/20',
    navContainerBorder: 'border-white/30',
    navContainerShadow: 'shadow-[0_4px_24px_rgba(56,189,248,0.25)]',
    activePillBg: 'bg-[#7DD3FC]',
    activePillBorder: 'border-2 border-[#E2E8F0]',
    activePillShadow: 'shadow-[2px_2px_0px_#0B1120]',
    activePillDot: 'bg-[#0B1120] shadow-none',
    activeTextColor: 'text-[#0B1120] font-black',
    inactiveTextColor: 'text-white/85',
    inactiveHoverText: 'hover:text-white',
    emailBtnBg: 'bg-white/15 hover:bg-white/25',
    emailBtnBorder: 'border-white/30 hover:border-[#7DD3FC]',
    emailBtnText: 'text-white',
    emailIconColor: 'text-[#7DD3FC]',
    mobileMenuBg: 'bg-[#1E3A5F]/95 backdrop-blur-lg',
    mobileMenuBorder: 'border-[#38BDF8]/40'
  }
};

const navItems = [
  { label: 'Profil', id: 'about' },
  { label: 'Projek', id: 'projects' },
  { label: 'TechStack', id: 'stack' },
  { label: 'Aktivitas', id: 'activity' },
  { label: 'Perjalanan', id: 'journey' },
  { label: 'Kontak', id: 'contact' },
];

export const NavigationBar: React.FC = () => {
  const { isScrolled, scrollToSection } = useScrollPosition();
  const { copied, copy } = useClipboard();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const isManualClickRef = useRef<boolean>(false);
  const manualClickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isManualClickRef.current) return;
      if (ticking) return;

      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;

        const focalPoint = window.scrollY + window.innerHeight * 0.42;
        const isAtBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;

        if (isAtBottom) {
          setActiveSection((prev) => (prev !== 'contact' ? 'contact' : prev));
          return;
        }

        // Check if user is in hero section before reaching Profile
        const aboutEl = document.getElementById('about');
        if (aboutEl && (window.scrollY + window.innerHeight * 0.35) < aboutEl.offsetTop) {
          setActiveSection((prev) => (prev !== 'hero' ? 'hero' : prev));
          return;
        }

        for (let i = navItems.length - 1; i >= 0; i--) {
          const item = navItems[i];
          const el = document.getElementById(item.id);
          if (el) {
            const top = el.offsetTop;
            if (focalPoint >= top) {
              setActiveSection((prev) => (prev !== item.id ? item.id : prev));
              break;
            }
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const unsubscribeLenis = onLenisScroll(handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribeLenis();
    };
  }, []);

  const handleNavClick = (id: string) => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    isManualClickRef.current = true;
    setActiveSection(id);
    setMobileMenuOpen(false);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToSection(id);
      });
    });

    if (manualClickTimerRef.current) clearTimeout(manualClickTimerRef.current);
    manualClickTimerRef.current = setTimeout(() => {
      isManualClickRef.current = false;
    }, 900);
  };

  const currentTheme = sectionThemes[activeSection] || sectionThemes.hero;
  const brandTheme = !isScrolled ? 'dark' : currentTheme.themeMode;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transform-gpu will-change-[background-color,border-color] transition-[background-color,border-color,box-shadow,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? `${currentTheme.headerBgScrolled} border-b ${currentTheme.headerBorderScrolled} py-3 ${currentTheme.headerShadowScrolled}`
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="flex shrink-0 items-center gap-2 text-left group cursor-pointer"
        >
          <BrandLogo size="md" withText theme={brandTheme} />
        </button>

        <nav
          className={`hidden lg:flex items-center relative p-1.5 rounded-full backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${currentTheme.navContainerBg} border ${currentTheme.navContainerBorder} ${currentTheme.navContainerShadow}`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="relative z-10 px-3 xl:px-4 py-1.5 rounded-full text-sm xl:text-base font-semibold transition-colors cursor-pointer group select-none"
              >
                {isActive && activeSection !== 'hero' && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className={`absolute inset-0 rounded-full pointer-events-none transition-colors duration-300 ${currentTheme.activePillBg} ${currentTheme.activePillBorder} ${currentTheme.activePillShadow}`}
                    transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {currentTheme.activePillDot && (
                      <span
                        className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${currentTheme.activePillDot}`}
                      />
                    )}
                  </motion.div>
                )}

                <span
                  className={`relative z-10 block transition-colors duration-300 ${
                    isActive
                      ? currentTheme.activeTextColor
                      : `${currentTheme.inactiveTextColor} ${currentTheme.inactiveHoverText}`
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => copy(profileData.contact.email)}
            className={`flex shrink-0 items-center gap-2 px-4 py-2 rounded-full border text-sm font-mono transition-all duration-300 backdrop-blur-md cursor-pointer group active:scale-95 ${currentTheme.emailBtnBg} ${currentTheme.emailBtnBorder} ${currentTheme.emailBtnText}`}
            title={`Salin email: ${profileData.contact.email}`}
            aria-label={`Salin email ${profileData.contact.email}`}
          >
            {copied ? (
              <>
                <Check className={`w-3.5 h-3.5 ${currentTheme.emailIconColor}`} />
                <span className={`font-bold ${currentTheme.emailBtnText}`}>Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className={`w-3.5 h-3.5 ${currentTheme.emailIconColor} group-hover:rotate-6 transition-transform`} />
                <span className="font-medium">Email</span>
              </>
            )}
          </button>
        </div>

        <div className="lg:hidden flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => copy(profileData.contact.email)}
            className={`p-2.5 rounded-xl border transition-all duration-300 backdrop-blur-md shadow-sm active:scale-95 ${currentTheme.emailBtnBg} ${currentTheme.emailBtnBorder} ${currentTheme.emailBtnText}`}
            aria-label="Salin email"
          >
            {copied ? (
              <Check className={`w-4 h-4 ${currentTheme.emailIconColor}`} />
            ) : (
              <Copy className={`w-4 h-4 ${currentTheme.emailIconColor}`} />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2.5 rounded-xl border transition-all duration-300 backdrop-blur-md shadow-sm active:scale-95 ${currentTheme.emailBtnBg} ${currentTheme.emailBtnBorder} ${currentTheme.emailBtnText}`}
            aria-label="Buka menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:hidden ${currentTheme.mobileMenuBg} border-b ${currentTheme.mobileMenuBorder} px-4 sm:px-6 py-4 mt-2 shadow-xl transition-colors duration-300 overflow-hidden`}
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2.5 px-3.5 rounded-xl text-base font-semibold transition-all ${
                      isActive
                        ? `${currentTheme.activePillBg} ${currentTheme.activePillBorder} ${currentTheme.activeTextColor}`
                        : `${currentTheme.inactiveTextColor} hover:${currentTheme.activeTextColor}`
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
