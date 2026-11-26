import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { ASSETS, type PageId } from '../data/abbasidData';
import { ZHA_EASE } from './ArchitecturalMotion';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSlideshowProps {
  onNavigate: (page: PageId) => void;
}

interface HeroSlide {
  index: string;
  label: string;
  caption: string;
  location: string;
  image: string;
  alt: string;
  targetPage: PageId;
}

const SLIDE_DURATION_MS = 6500;

const HERO_SLIDES: HeroSlide[] = [
  {
    index: '01',
    label: 'Practice Overview',
    caption: 'Boutique UK consultancy — residential, commercial & evidenced acquisitions',
    location: 'London · Greater Manchester',
    image: ASSETS.heroArchitectural,
    alt: 'Sculptural monochrome contemporary British architectural facade',
    targetPage: 'residential',
  },
  {
    index: '02',
    label: 'Residential Management',
    caption: 'Staged lettings, transparent fixed menus & full asset care',
    location: 'Residential Division',
    image: ASSETS.residentialLuxury,
    alt: 'Monochrome contemporary British residential apartment interior',
    targetPage: 'residential',
  },
  {
    index: '03',
    label: 'Commercial Estates',
    caption: 'Lease administration, FRI discipline & service charge clarity',
    location: 'Commercial Division',
    image: ASSETS.commercialEstate,
    alt: 'Monochrome limestone commercial parade and office building',
    targetPage: 'commercial',
  },
  {
    index: '04',
    label: 'Investments & Acquisitions',
    caption: 'Verified passing rents, realistic net yields & discreet off-market stock',
    location: 'Salford · North West',
    image: ASSETS.investmentSkyline,
    alt: 'Monochrome waterfront residential and commercial architecture in Salford Quays',
    targetPage: 'investments',
  },
];

export function HeroSlideshow({ onNavigate }: HeroSlideshowProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, currentIdx]);

  const activeSlide = HERO_SLIDES[currentIdx];

  return (
    <section
      className="relative min-h-[94vh] flex flex-col justify-between bg-[#0A0A0A] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Abbasid Property Architectural Showcase"
    >
      {/* Full-Bleed Cross-Dissolve Slideshow with Slow Ken Burns Drift */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.index}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 0.72, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: ZHA_EASE },
              scale: { duration: 7.5, ease: 'linear' },
            }}
            className="absolute inset-0 motion-print-safe"
          >
            <ImageWithFallback
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="w-full h-full object-cover object-center grayscale"
            />
          </motion.div>
        </AnimatePresence>

        {/* Calibrated Monochrome Contrast Scrim (WCAG AA across all frames) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/45 pointer-events-none" />
      </div>

      {/* Main Monumental Editorial Stage */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 lg:px-10 pt-36 pb-14 lg:pt-44 lg:pb-20 flex-1 flex flex-col justify-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-7">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, ease: ZHA_EASE }}
                className="text-xs tracking-[0.18em] text-neutral-300 font-medium motion-print-safe"
              >
                UK Boutique Property Consultancy · Residential · Commercial · Acquisitions
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: ZHA_EASE }}
                className="font-serif text-5xl sm:text-7xl lg:text-[88px] font-normal leading-[0.96] tracking-[-0.02em] text-white motion-print-safe"
              >
                Property, considered.
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: ZHA_EASE }}
              className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl font-light motion-print-safe"
            >
              A boutique property consultancy for landlords, tenants, owners and investors. Clear
              services. Clear prices. Experience built from owning, managing and acquiring property
              ourselves.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: ZHA_EASE }}
              className="flex flex-wrap items-center gap-6 pt-2 motion-print-safe"
            >
              <button
                type="button"
                onClick={() => onNavigate('residential')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0A0A0A] text-xs font-semibold tracking-[0.08em] hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>See Our Pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('charter')}
                className="inline-flex items-center gap-2 py-3 text-xs font-medium tracking-[0.08em] text-white border-b border-white/50 hover:border-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Our Commitment</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Active Plate Architectural Caption (Right Column) */}
          <div className="lg:col-span-4 lg:text-right space-y-2 pb-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: ZHA_EASE }}
                className="space-y-1.5"
              >
                <p className="font-mono text-[11px] text-neutral-400">
                  Plate {activeSlide.index} / 0{HERO_SLIDES.length} · {activeSlide.location}
                </p>
                <p className="font-serif text-xl text-white">{activeSlide.label}</p>
                <p className="text-xs text-neutral-300 font-light leading-relaxed lg:ml-auto lg:max-w-xs">
                  {activeSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slideshow Progress & Trust Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#0A0A0A]/80 backdrop-blur-xs">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Interactive Slide Selectors with Live Hairline Progress */}
          <div className="no-print grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 flex-1 max-w-3xl">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentIdx;
              return (
                <button
                  key={slide.index}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className="text-left group cursor-pointer space-y-2 focus-visible:outline-1 focus-visible:outline-white"
                >
                  <div className="flex items-center gap-2 text-[11px]">
                    <span
                      className={`font-mono tabular-nums transition-colors ${
                        isActive ? 'text-white' : 'text-neutral-500 group-hover:text-neutral-300'
                      }`}
                    >
                      {slide.index}
                    </span>
                    <span
                      className={`truncate transition-colors ${
                        isActive
                          ? 'text-white font-medium'
                          : 'text-neutral-400 group-hover:text-neutral-200'
                      }`}
                    >
                      {slide.label}
                    </span>
                  </div>
                  <div className="h-[1.5px] w-full bg-white/15 overflow-hidden">
                    {isActive && (
                      <motion.div
                        key={`prog-${currentIdx}-${paused}`}
                        className="h-full bg-white origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0.35 : 1 }}
                        transition={{
                          duration: paused ? 0.2 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Quiet Trust Line & Pause Toggle */}
          <div className="flex items-center justify-between lg:justify-end gap-5 text-xs text-neutral-400 shrink-0">
            <div className="hidden sm:flex items-center gap-3">
              <span>Transparent pricing</span>
              <span aria-hidden="true" className="text-neutral-600">
                /
              </span>
              <span>Fair to landlords &amp; tenants</span>
            </div>
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[11px] font-mono text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
            >
              {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
