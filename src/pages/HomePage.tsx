import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import {
  ASSETS,
  CHARTER_MATRIX,
  FOUNDER_HOME_STATS,
  INITIAL_VENTURES,
  INVESTMENT_LISTINGS,
  PLATFORM_PHASES,
  PRICING_TIERS,
  THREE_DIVISIONS,
  type InvestmentListing,
  type PageId,
  type VentureItem,
} from '../data/abbasidData';
import {
  ArchitecturalHairline,
  CurtainImageReveal,
  FadeSlideReveal,
  HoverPreviewIndex,
  MaskedReveal,
  ScrollShutterTrigger,
  ZHA_EASE,
} from '../components/ArchitecturalMotion';
import {
  ClosingArcCTA,
  DivisionWireframeVisual,
  ScrollConvergenceSection,
} from '../components/ReferenceAnimations';

interface HomePageProps {
  founderPhoto: string;
  onUpdateFounderPhoto: (dataUrl: string) => void;
  onNavigate: (page: PageId, presetTier?: string) => void;
  onOpenEnquiry: (subject?: string) => void;
  onOpenProperty: (listing: InvestmentListing) => void;
  onOpenPortal: () => void;
  onNotify: (msg: string) => void;
}

const DIVISION_VISUAL_VARIANTS: ('network' | 'dials' | 'curve')[] = [
  'network',
  'dials',
  'curve',
];

const STORY_PARAGRAPH_1 =
  'Abbasid Ltd is a small and exclusive global company engaged in estate agency, property development and property management. Established by our Director and Founder, Mr Abbasid, the company has its roots in a humble beginning: the acquisition of our very first property in 1997 for just £140.';

const STORY_PARAGRAPH_2 =
  'Since those early beginnings, Abbasid Ltd has continued to expand its involvement in the property sector, developing practical experience in property ownership, investment, development and commercial property management. Today, we are looking to build upon that experience and broaden our services, bringing together our knowledge, entrepreneurial approach and commitment to delivering quality and value.';

interface HeroSectionProps {
  heroVideoRef: React.RefObject<HTMLVideoElement | null>;
  isReducedMotion: boolean;
  onScrollToStory: () => void;
}

function HeroSection({ heroVideoRef, isReducedMotion, onScrollToStory }: HeroSectionProps) {
  const [heroK, setHeroK] = useState(0);

  useEffect(() => {
    if (isReducedMotion) {
      setHeroK(0);
      return;
    }

    let rafId: number;
    const updateParallax = () => {
      const H = window.innerHeight || 1;
      const k = Math.max(0, Math.min(1, window.scrollY / H));
      setHeroK(k);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isReducedMotion]);

  const k = isReducedMotion ? 0 : heroK;

  return (
    <section
      id="section-overview"
      style={{
        position: 'sticky',
        top: 0,
        height: '100svh',
        zIndex: 1,
      }}
      className="relative w-full overflow-hidden bg-[#0A0A0A] text-white flex flex-col justify-between items-center text-center px-6 lg:px-12 pt-24 sm:pt-28 pb-8 sm:pb-12"
    >
      {/* Existing Full-Bleed Monochrome Swirl Background Video (Untouched) */}
      <div
        aria-hidden="true"
        className="no-print absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <div
          style={{
            transform: isReducedMotion
              ? 'none'
              : `translateY(${k * 8}vh) scale(${1 + k * 0.1})`,
            transformOrigin: 'center center',
            willChange: isReducedMotion ? 'auto' : 'transform',
          }}
          className="absolute inset-0 w-full h-full"
        >
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          >
            <source src={ASSETS.heroVideo} type="video/mp4" />
          </video>
          {/* Subtle dark gradient overlay only at the top (behind the navbar) and around the center */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/40 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-[#0A0A0A]/35 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(10,10,10,0.5)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
        </div>

        {/* Black overlay on top of the hero that fades from 0 to 0.75 opacity */}
        <div
          style={{
            opacity: isReducedMotion ? 0 : k * 0.75,
            willChange: isReducedMotion ? 'auto' : 'opacity',
          }}
          className="absolute inset-0 bg-black pointer-events-none z-10"
        />
      </div>

      {/* Top Spacer / Navbar clearance */}
      <div className="relative z-10 w-full h-4" aria-hidden="true" />

      {/* Centered Hero Content with parallax translateY & opacity */}
      <div
        style={{
          transform: isReducedMotion ? 'none' : `translateY(${k * 16}vh)`,
          opacity: isReducedMotion ? 1 : Math.max(0, 1 - k * 1.1),
          willChange: isReducedMotion ? 'auto' : 'transform, opacity',
        }}
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center my-auto px-4"
      >
        {/* Small label above the heading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] as const }}
          className="font-mono text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.22em] text-neutral-400 select-none mb-6 sm:mb-8"
        >
          Estate agency, property development and property management
        </motion.p>

        {/* Heading on two lines */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.2, 0.7, 0.2, 1] as const }}
          className="font-serif font-light text-white tracking-[-0.03em] select-none text-center"
          style={{
            fontSize: 'clamp(56px, 9.2vw, 150px)',
            lineHeight: 0.98,
            fontWeight: 300,
          }}
        >
          <span className="block">Property,</span>
          <span className="block italic text-neutral-100">considered.</span>
        </motion.h1>

        {/* A thin 1px vertical line (64px tall) under the heading */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.75, ease: [0.2, 0.7, 0.2, 1] as const }}
          style={{ originY: 0 }}
          className="w-[1px] h-[64px] bg-white/45 mx-auto mt-8 sm:mt-10"
        />
      </div>

      {/* Bottom row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.95 }}
        style={{
          opacity: isReducedMotion ? 1 : Math.max(0, 1 - k * 1.5),
        }}
        className="relative z-10 w-full max-w-[1400px] mx-auto flex items-center justify-between text-[11px] sm:text-xs md:text-[13px] tracking-[0.2em] uppercase font-mono text-neutral-400 select-none pt-4"
      >
        <div>Established 1997</div>
        <div>
          <button
            type="button"
            onClick={onScrollToStory}
            className="text-neutral-300 hover:text-white underline underline-offset-4 decoration-neutral-500 hover:decoration-white transition-colors cursor-pointer uppercase tracking-[0.2em]"
          >
            Our story
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function OurStorySection() {
  return (
    <section
      id="manifesto"
      className="relative z-[2] bg-[#161614] text-[#F4F1EA] overflow-x-clip"
    >
      {/* Main Story Band */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-12 pb-16 sm:pb-20 lg:pb-24">
        {/* Top Editorial Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-10 sm:mb-12 lg:mb-14">
          <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA]">
            ABBASID
          </span>
          <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#A7A196]">
            ABOUT
          </span>
        </div>

        {/* Two-Column Editorial Grid: Photo Left, Story Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* Left Column: Existing Property Photo */}
          <div className="lg:col-span-5">
            <div className="w-full overflow-hidden bg-[#1E1D1B]">
              <img
                src={ASSETS.heroArchitectural}
                alt="Abbasid Property estate architecture"
                className="w-full aspect-[4/4.3] object-cover object-center block"
              />
            </div>
          </div>

          {/* Right Column: Story Copy */}
          <div className="lg:col-span-7 max-w-[580px]">
            <p className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#BFA377] mb-3 sm:mb-4">
              THE ABBASID STORY
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.04] tracking-[-0.015em] text-[#F4F1EA] mb-6 sm:mb-7">
              Our Story
            </h2>

            <div className="font-sans text-[15px] sm:text-base leading-[1.72] text-[#D7D2C8] space-y-6">
              <p>{STORY_PARAGRAPH_1}</p>

              <div className="w-10 h-[1px] bg-[#BFA377]/80" aria-hidden="true" />

              <p>{STORY_PARAGRAPH_2}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Separate Full-Width Milestones Band */}
      <div className="w-full bg-[#111110] border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
            {/* Left Milestone: 1997 */}
            <div>
              <div className="w-8 h-[1px] bg-[#BFA377]/80 mb-5" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-7">
                <span className="font-serif text-4xl sm:text-[42px] font-normal leading-none tracking-[-0.02em] text-[#F4F1EA] shrink-0">
                  1997
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-[22px] font-normal leading-snug text-[#F4F1EA]">
                    Where it all began
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#B5B0A6] mt-1.5">
                    The first property acquired for just £140.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Milestone: Today */}
            <div>
              <div className="w-8 h-[1px] bg-[#BFA377]/80 mb-5" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-7">
                <span className="font-serif text-4xl sm:text-[42px] font-normal leading-none tracking-[-0.02em] text-[#F4F1EA] shrink-0">
                  Today
                </span>
                <div className="max-w-[360px]">
                  <h3 className="font-serif text-xl sm:text-[22px] font-normal leading-snug text-[#F4F1EA]">
                    Growing beyond boundaries
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-[#B5B0A6] mt-1.5">
                    Expanding into property ownership, investment, development and commercial property management.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage({
  founderPhoto,
  onNavigate,
  onOpenEnquiry,
  onOpenProperty,
  onOpenPortal,
  onNotify,
}: HomePageProps) {
  const [ventures, setVentures] = useState<VentureItem[]>(INITIAL_VENTURES);
  const [addingVenture, setAddingVenture] = useState(false);
  const [vCategory, setVCategory] = useState('');
  const [vTitle, setVTitle] = useState('');
  const [vDesc, setVDesc] = useState('');
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const opportunitiesRef = useRef<HTMLElement>(null);
  const isReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay policy fallback — muted attribute remains set for playback
      });
    }
  }, []);

  const handleAddVenture = (e: FormEvent) => {
    e.preventDefault();
    if (!vTitle.trim() || !vDesc.trim()) return;
    setVentures((prev) => [
      ...prev,
      {
        id: `venture-${Date.now()}`,
        category: vCategory.trim() || 'Group Venture',
        title: vTitle.trim(),
        desc: vDesc.trim(),
        actionLabel: 'Enquire About Venture',
      },
    ]);
    setVCategory('');
    setVTitle('');
    setVDesc('');
    setAddingVenture(false);
    onNotify(`Added "${vTitle.trim()}" to The Wider Group.`);
  };

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* 1 & 2. HERO (STICKY PARALLAX) + OUR STORY (260vh SCROLL HIGHLIGHT) */}
      <div className="relative bg-[#0A0A0A]">
        <HeroSection
          heroVideoRef={heroVideoRef}
          isReducedMotion={isReducedMotion}
          onScrollToStory={() => {
            document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <OurStorySection />
      </div>

      {/* 3. STICKY SCROLL-DRIVEN 4-SPLINE CONVERGENCE SECTION (REFERENCE VIDEO 00:07–00:15) */}
      <ScrollConvergenceSection
        onEnquire={() => onOpenEnquiry('Unified Consultancy Consultation')}
        onExploreAbout={() => onNavigate('about')}
      />

      {/* 4. WHAT WE DO — THREE DIVISIONS WITH LIVE ANIMATED WIREFRAME CARDS (REFERENCE VIDEO 00:16–00:20) */}
      <section id="section-divisions" className="py-24 lg:py-32 bg-[#0A0A0A] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8">
            <div className="lg:col-span-7 space-y-3">
              <FadeSlideReveal>
                <p className="font-mono text-[11px] text-neutral-400 tracking-[0.18em] uppercase">
                  What We Do
                </p>
              </FadeSlideReveal>
              <MaskedReveal delay={0.08}>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-white">
                  Three divisions, one standard.
                </h2>
              </MaskedReveal>
            </div>
            <FadeSlideReveal delay={0.14} className="lg:col-span-5">
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
                Choose exactly the level of support you need. Nothing hidden, nothing bundled that
                you did not ask for.
              </p>
            </FadeSlideReveal>
          </div>
          <ArchitecturalHairline dark className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {THREE_DIVISIONS.map((div, idx) => (
              <FadeSlideReveal key={div.id} delay={idx * 0.1}>
                <article
                  onClick={() => onNavigate(div.id)}
                  className="group cursor-pointer h-full flex flex-col justify-between bg-[#111111] border border-neutral-800 hover:border-neutral-400 transition-colors duration-300"
                >
                  <div>
                    {/* Live Monochrome Animated Wireframe Card Visual */}
                    <DivisionWireframeVisual variant={DIVISION_VISUAL_VARIANTS[idx]} />

                    <div className="p-7 sm:p-8 space-y-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-xs text-neutral-400">[{div.index}]</span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-neutral-500">
                          {div.subtitle}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-white group-hover:text-neutral-200 transition-colors">
                        {div.title}
                      </h3>
                      <p className="text-sm text-neutral-400 leading-relaxed font-light">
                        {div.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 sm:px-8 py-5 border-t border-neutral-800 flex items-center justify-between text-xs font-mono tracking-[0.06em] text-neutral-200">
                    <span>{div.ctaLabel}</span>
                    <span className="w-7 h-7 border border-neutral-700 group-hover:bg-white group-hover:text-[#0A0A0A] group-hover:border-white inline-flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </FadeSlideReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED INVESTMENT & ACQUISITIONS — SELECTED WORKS HOVER-REVEAL INDEX (REFERENCE 00:23–00:24) */}
      <section
        id="section-opportunities"
        ref={opportunitiesRef}
        className="relative pt-16 sm:pt-20 lg:pt-24 pb-24 lg:pb-32 bg-white text-[#0A0A0A] border-b border-neutral-200"
      >
        <ScrollShutterTrigger
          targetRef={opportunitiesRef}
          keyPrefix="opportunities-shutter"
        />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <p className="font-mono text-[11px] text-neutral-500 tracking-[0.16em] uppercase">
                Investment &amp; Acquisitions · Interactive Index
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#0A0A0A]">
                Opportunities, properly evidenced.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('investments')}
              className="inline-flex items-center gap-3 px-5 py-3 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white text-xs font-mono tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>View All 6 Opportunities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-px w-full bg-neutral-200 mb-10 lg:mb-12" />

          <HoverPreviewIndex
            listings={INVESTMENT_LISTINGS.slice(0, 4)}
            onSelect={onOpenProperty}
            disableEntranceAnimation
          />

          <p className="text-xs text-neutral-500 mt-8 leading-relaxed">
            Hover over any row to preview the monochrome dossier plate, or select to open the full
            gallery and mortgage sensitivity calculator. Returns shown are indicative, evidenced
            where stated and never guaranteed. Values and income can fall as well as rise.
          </p>
        </div>
      </section>

      {/* 6. FOUNDER & HERITAGE EDITORIAL SPOTLIGHT (MATTE OBSIDIAN #0B0B0B) */}
      <section
        id="section-founder"
        className="py-[64px] lg:py-[96px] bg-[#0B0B0B] text-white border-b border-white/[0.08] avoid-break"
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div
            className="grid grid-cols-1 lg:grid-cols-12 items-center"
            style={{ gap: 'clamp(40px, 6vw, 96px)' }}
          >
            {/* Left: Profile Card */}
            <div className="lg:col-span-4 w-full max-w-[420px] flex flex-col">
              <div className="relative overflow-hidden rounded-[6px] border border-white/10 bg-[#121212]">
                <CurtainImageReveal
                  src={founderPhoto}
                  alt="Waqar Ahmed Abbasi — Founder and Principal of Abbasid Property"
                  className="aspect-[4/5] max-h-[560px] w-full"
                  imgClassName="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-5 pb-4 border-b border-white/10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-sans text-xs tracking-[0.04em] text-neutral-400">
                    Founder &amp; Principal
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-neutral-400">
                    BA, MBA
                  </span>
                </div>
                <p className="font-serif text-[28px] leading-tight tracking-[-0.01em] text-[#F5F5F2] mt-1.5">
                  Waqar Ahmed Abbasi
                </p>
              </div>
            </div>

            {/* Right: Content & Stats */}
            <div className="lg:col-span-8 flex flex-col items-start pt-0 w-full">
              {/* Top Headline with extending hairline divider */}
              <div className="w-full max-w-[640px] flex items-center gap-4 mb-6">
                <p className="font-mono text-[11px] leading-none text-[#C8B273] tracking-[0.22em] uppercase whitespace-nowrap">
                  Founder &amp; Heritage
                </p>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <h2
                className="font-serif font-light leading-[1.1] text-[#F5F5F2] mb-6 max-w-[640px]"
                style={{ fontSize: 'clamp(34px, 3.4vw, 52px)' }}
              >
                A first flat for £140, a{' '}
                <span className="italic text-[#D4D2CD]">lifetime of property.</span>
              </h2>

              <p className="font-sans max-w-[640px] text-[17px] sm:text-[18px] leading-[1.65] text-[#D4D2CD] font-light mb-10">
                It began with a Salford flat bought at auction for £140 in 1998—reported
                nationally as one of the country&rsquo;s cheapest property purchases. What
                started as a personal milestone grew into decades of practical property
                ownership, BBC broadcasting, public governance, and community leadership.
              </p>

              {/* 4 Highlight Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-[640px] w-full mb-10">
                {FOUNDER_HOME_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[6px] border border-white/[0.08] bg-white/[0.025] p-5 h-full flex flex-col justify-between"
                  >
                    <p className="font-serif text-[30px] sm:text-[32px] leading-none text-[#F5F5F2] tabular-nums whitespace-nowrap">
                      {stat.value}
                    </p>
                    <p className="font-sans text-[12.5px] text-neutral-400 mt-3.5 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-3.5 px-6 py-3.5 rounded-[4px] border border-white/25 hover:border-[#C8B273] hover:bg-white/[0.04] text-[#F5F5F2] text-[11px] font-mono tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Meet the founder &amp; archive</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C8B273] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESIDENTIAL PRICING SNAPSHOT */}
      <section id="section-pricing" className="py-24 lg:py-32 border-b border-neutral-200 avoid-break">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <div className="max-w-2xl space-y-3">
              <FadeSlideReveal>
                <p className="font-mono text-[11px] text-neutral-500 tracking-[0.16em] uppercase">
                  Residential Pricing
                </p>
              </FadeSlideReveal>
              <MaskedReveal delay={0.08}>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#0A0A0A]">
                  Staged services. Visible prices.
                </h2>
              </MaskedReveal>
              <FadeSlideReveal delay={0.14}>
                <p className="text-sm sm:text-base text-neutral-600 font-light">
                  Every inclusion and exclusion stated upfront. Combine individual services or
                  choose a complete tier.
                </p>
              </FadeSlideReveal>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('residential')}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A] border-b border-[#0A0A0A] pb-1 hover:text-neutral-600 hover:border-neutral-400 transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore Full Pricing &amp; Bespoke Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <ArchitecturalHairline className="mb-14" />

          <FadeSlideReveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200">
              {PRICING_TIERS.map((tier) => {
                const isDark = Boolean(tier.highlighted);
                return (
                  <div
                    key={tier.id}
                    className={`p-8 sm:p-10 flex flex-col justify-between ${
                      isDark ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-xs tracking-[0.14em] font-medium ${
                            isDark ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          {tier.name}
                        </p>
                        {tier.highlightNote && (
                          <span className="font-mono text-[11px] text-neutral-300">
                            {tier.highlightNote}
                          </span>
                        )}
                      </div>
                      <p className="font-serif text-3xl mt-4">{tier.priceLabel}</p>
                      <p
                        className={`text-xs mt-2 pb-6 border-b ${
                          isDark
                            ? 'text-neutral-400 border-neutral-800'
                            : 'text-neutral-500 border-neutral-200'
                        }`}
                      >
                        {tier.tagline}
                      </p>
                      <ul
                        className={`mt-6 space-y-3 text-sm font-light ${
                          isDark ? 'text-neutral-200' : 'text-neutral-700'
                        }`}
                      >
                        {tier.inclusions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-neutral-500">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('residential', tier.name)}
                      className={`mt-10 w-full py-3.5 text-xs font-medium tracking-[0.06em] transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-white text-[#0A0A0A] hover:bg-neutral-200'
                          : 'border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
                      }`}
                    >
                      Configure {tier.name}
                    </button>
                  </div>
                );
              })}
            </div>
          </FadeSlideReveal>
        </div>
      </section>

      {/* 8. THE ABBASID CHARTER PREVIEW */}
      <section className="py-24 lg:py-28 bg-[#F6F6F5] border-b border-neutral-200 avoid-break">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <FadeSlideReveal>
                <p className="font-mono text-[11px] text-neutral-500 tracking-[0.16em] uppercase">
                  The Abbasid Charter
                </p>
              </FadeSlideReveal>
              <MaskedReveal delay={0.08}>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-tight text-[#0A0A0A]">
                  A well-managed home is a shared responsibility.
                </h2>
              </MaskedReveal>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('charter')}
              className="px-6 py-3.5 border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white text-xs font-medium tracking-[0.06em] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              Read The Full Charter
            </button>
          </div>

          <FadeSlideReveal delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-300 border border-neutral-300">
              {[
                { index: '01', title: 'Landlords', body: CHARTER_MATRIX[1].shortSummary },
                { index: '02', title: 'Tenants', body: CHARTER_MATRIX[2].shortSummary },
                { index: '03', title: 'Abbasid', body: CHARTER_MATRIX[0].shortSummary },
              ].map((item) => (
                <div key={item.title} className="bg-white p-8 sm:p-10 space-y-4">
                  <p className="font-mono text-xs text-neutral-500">
                    [{item.index}] · {item.title}
                  </p>
                  <p className="text-sm text-neutral-700 leading-relaxed font-light">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </FadeSlideReveal>
        </div>
      </section>

      {/* 9. THE WIDER GROUP & PLATFORM ARCHITECTURE */}
      <section className="py-24 lg:py-28 bg-white border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-20">
          {/* Wider Group */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
              <div>
                <p className="font-mono text-[11px] text-neutral-500 tracking-[0.16em] uppercase">
                  The Wider Group
                </p>
                <MaskedReveal delay={0.06}>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] mt-2">
                    Other ventures
                  </h2>
                </MaskedReveal>
              </div>
              <button
                type="button"
                onClick={() => setAddingVenture((prev) => !prev)}
                className="no-print inline-flex items-center gap-2 px-4 py-2.5 border border-[#0A0A0A] text-xs font-medium hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                {addingVenture ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{addingVenture ? 'Close Form' : 'Add Venture'}</span>
              </button>
            </div>
            <ArchitecturalHairline className="mb-10 bg-neutral-300" />

            {addingVenture && (
              <form
                onSubmit={handleAddVenture}
                className="bg-[#F6F6F5] border border-neutral-300 p-6 mb-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
              >
                <div className="md:col-span-3">
                  <label className="block text-xs text-neutral-600 mb-1.5">Category</label>
                  <input
                    type="text"
                    value={vCategory}
                    onChange={(e) => setVCategory(e.target.value)}
                    placeholder="e.g. Digital Advisory"
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 text-sm focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-xs text-neutral-600 mb-1.5">Venture Title *</label>
                  <input
                    type="text"
                    value={vTitle}
                    onChange={(e) => setVTitle(e.target.value)}
                    placeholder="Venture name"
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    required
                  />
                </div>
                <div className="md:col-span-4">
                  <label className="block text-xs text-neutral-600 mb-1.5">Summary *</label>
                  <input
                    type="text"
                    value={vDesc}
                    onChange={(e) => setVDesc(e.target.value)}
                    placeholder="Concise description of the venture"
                    className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 text-sm focus:border-[#0A0A0A] focus:outline-none"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0A0A0A] text-white text-xs font-medium hover:bg-neutral-800 cursor-pointer"
                  >
                    Save Venture
                  </button>
                </div>
              </form>
            )}

            <FadeSlideReveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-300 border border-neutral-300">
                {ventures.map((v) => (
                  <div key={v.id} className="bg-white p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-neutral-500">
                        {v.category}
                      </p>
                      <h3 className="font-serif text-2xl text-[#0A0A0A]">{v.title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed font-light">
                        {v.desc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(`${v.title} — Wider Group Enquiry`)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] hover:text-neutral-600 cursor-pointer self-start"
                    >
                      <span>{v.actionLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </FadeSlideReveal>
          </div>

          {/* Platform Architecture */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
              <div>
                <p className="font-mono text-[11px] text-neutral-500 tracking-[0.16em] uppercase">
                  Platform Architecture
                </p>
                <MaskedReveal delay={0.06}>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] mt-2">
                    Built for staged, disciplined growth.
                  </h2>
                </MaskedReveal>
              </div>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A0A0A] text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <span>Preview Phase 3 Client Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <ArchitecturalHairline className="mb-10 bg-neutral-300" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PLATFORM_PHASES.map((p, idx) => (
                <FadeSlideReveal key={p.phase} delay={idx * 0.08}>
                  <div className="border-t border-[#0A0A0A] pt-5 space-y-2.5">
                    <p className="font-mono text-xs text-neutral-500">{p.phase}</p>
                    <h3 className="font-serif text-2xl text-[#0A0A0A]">{p.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed font-light">{p.desc}</p>
                  </div>
                </FadeSlideReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CLOSING CONCENTRIC HORIZON ARC CTA (REFERENCE VIDEO 00:25–00:28) */}
      <ClosingArcCTA onEnquire={() => onOpenEnquiry('Direct Property Consultation')} />
    </div>
  );
}
