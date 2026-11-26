import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { ASSETS, type PageId } from '../data/abbasidData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (subject?: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  page?: PageId;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'story', label: 'Our story' },
  { id: 'residential', label: 'Residential', page: 'residential' },
  { id: 'commercial', label: 'Commercial', page: 'commercial' },
  { id: 'investments', label: 'Investments', page: 'investments' },
  { id: 'charter', label: 'Charter', page: 'charter' },
  { id: 'about', label: 'About', page: 'about' },
];

export function Navbar({ activePage, onNavigate, onOpenEnquiry }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const firstLinkRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  // Show navbar only at the top of the page (scrollY = 0) or when menu is open
  useEffect(() => {
    let ticking = false;

    const updateNav = () => {
      setNavVisible(menuOpen || window.scrollY <= 0);
      ticking = false;
    };

    updateNav();

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNav);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Lock body scroll while menu is open
  useEffect(() => {
    if (menuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [menuOpen]);

  // Focus first link on open
  useEffect(() => {
    if (menuOpen) {
      const timer = window.setTimeout(() => {
        firstLinkRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [menuOpen]);

  const handleLinkClick = (item: MenuItem) => {
    setMenuOpen(false);
    if (item.id === 'story') {
      if (activePage === 'home') {
        const el = document.getElementById('manifesto');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        onNavigate('home');
        window.setTimeout(() => {
          const el = document.getElementById('manifesto');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 120);
      }
      return;
    }

    if (item.page) {
      onNavigate(item.page);
    }
  };

  const MENU_EASE = [0.2, 0.7, 0.2, 1] as const;

  const linkVariants: Variants = {
    initial: prefersReduced
      ? { opacity: 0 }
      : { y: 40, opacity: 0 },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: prefersReduced
        ? { duration: 0.3 }
        : {
            duration: 0.7,
            delay: 0.08 * i,
            ease: MENU_EASE,
          },
    }),
    exit: (i: number) => ({
      y: prefersReduced ? 0 : -20,
      opacity: 0,
      transition: prefersReduced
        ? { duration: 0.2 }
        : {
            duration: 0.25,
            delay: (MENU_ITEMS.length - 1 - i) * 0.04,
            ease: MENU_EASE,
          },
    }),
  };

  const isShown = navVisible || menuOpen;

  return (
    <>
      {/* NAVBAR: Fixed at top, shown only at scrollY = 0 or when menu is open */}
      <header
        style={{
          transform: isShown ? 'translateY(0)' : 'translateY(-150%)',
          opacity: isShown ? 1 : 0,
          visibility: isShown ? 'visible' : 'hidden',
          pointerEvents: isShown ? 'auto' : 'none',
          height: isShown ? 'auto' : 0,
          overflow: isShown ? 'visible' : 'hidden',
          border: 'none',
          boxShadow: 'none',
          outline: 'none',
          background: isShown ? undefined : 'transparent',
          transition: prefersReduced
            ? 'none'
            : isShown
              ? 'transform 0.3s ease, opacity 0.3s ease, visibility 0s linear 0s'
              : 'transform 0.3s ease, opacity 0.3s ease, visibility 0s linear 0.3s, height 0s linear 0.3s',
        }}
        className={`no-print fixed top-0 left-0 right-0 w-full z-[1000] border-0 shadow-none outline-none ${
          isShown
            ? 'bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/45 to-transparent'
            : 'bg-transparent'
        }`}
      >
        <div
          style={{ height: 'var(--header-h)' }}
          className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-3 items-center"
        >
          {/* Left: "Menu" button with 2-line burger icon that morphs into an X when open */}
          <div className="justify-self-start flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex items-center gap-3 text-white uppercase text-[11px] sm:text-xs font-mono tracking-[0.2em] cursor-pointer group select-none py-2 focus-visible:outline-white"
            >
              <div className="relative w-5 sm:w-6 h-4 flex items-center justify-center">
                <span
                  className={`absolute h-[1px] w-5 sm:w-6 bg-white transition-all duration-300 ease-out origin-center ${
                    menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                  }`}
                />
                <span
                  className={`absolute h-[1px] w-5 sm:w-6 bg-white transition-all duration-300 ease-out origin-center ${
                    menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                  }`}
                />
              </div>
              <span className="hidden sm:inline-block transition-opacity duration-200">
                Menu
              </span>
            </button>
          </div>

          {/* Center: Abbasid logo */}
          <div className="justify-self-center flex items-center justify-center bg-transparent border-0 shadow-none">
            <button
              type="button"
              onClick={() => {
                if (menuOpen) setMenuOpen(false);
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center justify-center bg-transparent border-0 shadow-none cursor-pointer focus-visible:outline-white"
              aria-label="Abbasid Property Home"
            >
              <img
                src={ASSETS.brandLogo}
                alt="Abbasid Property"
                referrerPolicy="no-referrer"
                className="h-[50px] sm:h-[68px] lg:h-[75px] w-auto object-contain bg-transparent border-0 shadow-none select-none"
              />
            </button>
          </div>

          {/* Right: "Enquire" button, thin 1px white outline, uppercase, letter-spacing .2em. On hover fills white with black text */}
          <div className="justify-self-end flex items-center justify-end">
            <button
              type="button"
              onClick={() => {
                if (menuOpen) setMenuOpen(false);
                onOpenEnquiry('General Property Consultation');
              }}
              className="px-4 sm:px-6 py-2 sm:py-2.5 border border-white text-white text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] transition-all duration-200 hover:bg-white hover:text-black cursor-pointer whitespace-nowrap focus-visible:outline-white"
            >
              Enquire
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN MENU: Covers whole screen, near-black #0d0c0c, fades in over 450ms */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: 0.45,
                delay: prefersReduced ? 0 : 0.28,
                ease: 'easeInOut',
              },
            }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            style={{
              height: '100dvh',
              paddingTop: 'calc(var(--header-h) + 16px)',
              paddingBottom: '16px',
              boxSizing: 'border-box',
            }}
            className="fixed inset-0 z-[900] bg-[#0d0c0c] flex flex-col items-center px-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation menu"
          >
            <nav className="fullscreen-menu-nav">
              {MENU_ITEMS.map((item, index) => (
                <div key={item.id} className="overflow-hidden text-center w-full max-w-full">
                  <motion.button
                    ref={index === 0 ? firstLinkRef : undefined}
                    type="button"
                    custom={index}
                    variants={linkVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    onClick={() => handleLinkClick(item)}
                    className="fullscreen-menu-link font-serif font-light text-[#8c8985] hover:text-white hover:italic transition-colors duration-200 cursor-pointer text-center block mx-auto focus-visible:outline-none focus-visible:text-white tracking-[-0.01em]"
                    style={{
                      fontWeight: 300,
                    }}
                  >
                    {item.label}
                  </motion.button>
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
