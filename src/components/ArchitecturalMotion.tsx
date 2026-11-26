import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { InvestmentListing } from '../data/abbasidData';
import { ImageWithFallback } from './ImageWithFallback';

/**
 * ZHA-inspired architectural counterweight easing:
 * decisive launch with a composed, gallery-grade settle.
 */
export const ZHA_EASE = [0.22, 1, 0.36, 1] as const;

/* ==================== 1. READING PROGRESS HAIRLINE ==================== */
export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="no-print fixed top-[72px] left-0 right-0 h-[1.5px] bg-[#0A0A0A] origin-left z-30 pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ==================== 2. MASKED LINE-BY-LINE TEXT REVEAL ==================== */
interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
}: MaskedRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="motion-print-safe"
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.75, delay, ease: ZHA_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ==================== 3. SUBTLE EDITORIAL FADE-SLIDE ==================== */
interface FadeSlideRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function FadeSlideReveal({
  children,
  delay = 0,
  className = '',
  yOffset = 22,
}: FadeSlideRevealProps) {
  return (
    <motion.div
      className={`motion-print-safe ${className}`}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: ZHA_EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ==================== 4. HORIZONTAL ARCHITECTURAL HAIRLINE ==================== */
interface ArchitecturalHairlineProps {
  dark?: boolean;
  delay?: number;
  className?: string;
}

export function ArchitecturalHairline({
  dark = false,
  delay = 0,
  className = '',
}: ArchitecturalHairlineProps) {
  return (
    <motion.div
      className={`motion-print-safe h-px w-full origin-left ${
        dark ? 'bg-neutral-800' : 'bg-neutral-200'
      } ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, delay, ease: ZHA_EASE }}
      aria-hidden="true"
    />
  );
}

/* ==================== 5. CURTAIN MASKED IMAGE REVEAL ==================== */
interface CurtainImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export function CurtainImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}: CurtainImageRevealProps) {
  return (
    <motion.div
      className={`motion-print-safe overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.35 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: ZHA_EASE }}
    >
      <motion.div
        className="motion-print-safe w-full h-full"
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, delay, ease: ZHA_EASE }}
      >
        <ImageWithFallback src={src} alt={alt} className={imgClassName} />
      </motion.div>
    </motion.div>
  );
}

/* ==================== 6. ARCHITECTURAL PAGE TRANSITION STAGE (STAGGERED PIXEL SHUTTER) ==================== */
interface PageTransitionStageProps {
  pageKey: string;
  children: ReactNode;
}

const SHUTTER_CELLS = Array.from({ length: 32 }, (_, idx) => {
  const row = Math.floor(idx / 8);
  const col = idx % 8;
  const hash = ((row * 19 + col * 11) % 7) * 0.022;
  const delay = Number((row * 0.028 + hash).toFixed(3));
  return { idx, delay };
});

export function ShutterGridOverlay({ keyPrefix }: { keyPrefix: string }) {
  return (
    <div
      key={keyPrefix}
      aria-hidden="true"
      className="no-print fixed inset-0 z-50 pointer-events-none grid grid-cols-8 grid-rows-4"
    >
      {SHUTTER_CELLS.map((cell) => (
        <motion.div
          key={cell.idx}
          className="bg-[#0A0A0A] w-full h-full"
          initial={{ opacity: 0.94, scale: 1.02 }}
          animate={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.36, delay: cell.delay, ease: ZHA_EASE }}
        />
      ))}
    </div>
  );
}

export function ScrollShutterTrigger({
  targetRef,
  keyPrefix = 'scroll-shutter',
  onReveal,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  keyPrefix?: string;
  onReveal?: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const wasInRangeRef = useRef(false);
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  useEffect(() => {
    if (prefersReduced) {
      onRevealRef.current?.();
      return;
    }

    let rafId = 0;

    const checkPosition = () => {
      const el = targetRef.current;
      if (!el) return;

      // Never trigger on initial page load before the user actually scrolls
      if (window.scrollY < 50) {
        wasInRangeRef.current = false;
        return;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      const isCompletelyOut = rect.top > vh * 0.9 || rect.bottom < vh * 0.05;
      if (isCompletelyOut) {
        wasInRangeRef.current = false;
        return;
      }

      const isReached = rect.top <= vh * 0.55 && rect.bottom >= vh * 0.25;
      if (!wasInRangeRef.current && isReached) {
        wasInRangeRef.current = true;
        onRevealRef.current?.();
        setPlayCount((c) => c + 1);
        setIsPlaying(true);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkPosition();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetRef, prefersReduced]);

  useEffect(() => {
    if (!isPlaying || prefersReduced) return;
    const timerId = window.setTimeout(() => setIsPlaying(false), 700);
    return () => window.clearTimeout(timerId);
  }, [isPlaying, playCount, prefersReduced]);

  if (!isPlaying || prefersReduced) return null;

  return <ShutterGridOverlay keyPrefix={`${keyPrefix}-${playCount}`} />;
}

export function PageTransitionStage({
  pageKey,
  children,
}: PageTransitionStageProps) {
  return (
    <div className="relative">
      {/* Staggered 8x4 monochrome pixel-block shutter dissolve matching reference video 00:21–00:22 */}
      <ShutterGridOverlay keyPrefix={`curtain-${pageKey}`} />
      <AnimatePresence mode="wait">
        <motion.div
          key={pageKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: ZHA_EASE }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ==================== 7. HOVER-REVEAL ARCHITECTURAL PROJECT INDEX (REFERENCE 00:23–00:24) ==================== */
interface HoverPreviewIndexProps {
  listings: InvestmentListing[];
  onSelect: (listing: InvestmentListing) => void;
  disableEntranceAnimation?: boolean;
}

export function HoverPreviewIndex({
  listings,
  onSelect,
  disableEntranceAnimation = false,
}: HoverPreviewIndexProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Spring-tracked floating coordinates (zero React re-renders during pointer move)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.6 });

  const hoveredListing = listings.find((item) => item.id === hoveredId) || null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const previewWidth = 300;
    const previewHeight = 225;
    // Clamp floating preview cleanly inside container horizontal bounds
    const targetX = Math.min(
      Math.max(e.clientX - rect.left + 28, 16),
      Math.max(16, rect.width - previewWidth - 16),
    );
    const targetY = Math.min(
      Math.max(e.clientY - rect.top - previewHeight / 2, -24),
      Math.max(0, rect.height - previewHeight + 24),
    );
    rawX.set(targetX);
    rawY.set(targetY);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onMouseLeave={() => setHoveredId(null)}
      className="relative"
    >
      {/* Column Index Header (Desktop) */}
      <motion.div
        initial={disableEntranceAnimation ? false : { opacity: 0, y: 18 }}
        whileInView={disableEntranceAnimation ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, delay: 0.05, ease: ZHA_EASE }}
        className="hidden lg:grid lg:grid-cols-12 gap-4 pb-3 border-b border-[#0A0A0A] text-[11px] font-mono text-neutral-500 tracking-[0.08em] uppercase"
      >
        <div className="col-span-1">No.</div>
        <div className="col-span-4">Opportunity</div>
        <div className="col-span-2">Sector</div>
        <div className="col-span-2">Location</div>
        <div className="col-span-2 text-right">Guide / Rent</div>
        <div className="col-span-1 text-right">Yield</div>
      </motion.div>

      {/* Interactive Rows */}
      <div className="divide-y divide-neutral-200 border-b border-neutral-200">
        {listings.map((item, idx) => {
          const isHovered = hoveredId === item.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <motion.div
              key={item.id}
              initial={disableEntranceAnimation ? false : { opacity: 0, y: 22 }}
              whileInView={disableEntranceAnimation ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.7, delay: 0.08 + idx * 0.08, ease: ZHA_EASE }}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(item)}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                animate={{ opacity: isDimmed ? 0.36 : 1 }}
                transition={{ duration: 0.22, ease: ZHA_EASE }}
                className="group w-full text-left py-7 lg:py-8 px-2 lg:px-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center cursor-pointer transition-colors hover:bg-[#F6F6F5] focus-visible:bg-[#F6F6F5] avoid-break"
              >
                {/* Mobile/Touch Inline Monochrome Thumbnail */}
                <div className="lg:hidden overflow-hidden aspect-[16/9] bg-neutral-100 mb-2">
                  <ImageWithFallback
                    src={item.gallery[0].image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-1 flex items-center justify-between lg:block">
                  <span className="font-mono text-xs text-neutral-400 group-hover:text-[#0A0A0A] transition-colors tabular-nums">
                    [{String(idx + 1).padStart(2, '0')}]
                  </span>
                  <span className="lg:hidden font-mono text-xs font-medium text-[#0A0A0A] tabular-nums">
                    [{item.grossYield.toFixed(1)}% GROSS]
                  </span>
                </div>

                <div className="lg:col-span-4 pr-4">
                  <h3 className="font-serif text-2xl sm:text-[30px] text-neutral-600 group-hover:text-[#0A0A0A] leading-snug transition-all duration-200 group-hover:translate-x-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-1 lg:hidden">
                    {item.type} · {item.location}
                  </p>
                </div>

                <div className="hidden lg:block lg:col-span-2 font-mono text-[11px] uppercase tracking-[0.06em] text-neutral-500 group-hover:text-neutral-800 transition-colors">
                  {item.type}
                </div>

                <div className="hidden lg:block lg:col-span-2 text-xs text-neutral-500 group-hover:text-neutral-800 transition-colors">
                  {item.location}
                </div>

                <div className="lg:col-span-2 lg:text-right font-mono text-xs tabular-nums">
                  <p className="font-medium text-[#0A0A0A]">{item.priceText}</p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">{item.rentText}</p>
                </div>

                <div className="hidden lg:flex lg:col-span-1 items-center justify-end gap-2.5">
                  <span className="font-mono text-xs font-medium text-[#0A0A0A] tabular-nums">
                    [{item.grossYield.toFixed(1)}%]
                  </span>
                  <span className="w-8 h-8 border border-neutral-300 text-neutral-500 group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A] inline-flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Desktop Floating Spring-Tracked Monochrome Preview Frame */}
      <AnimatePresence>
        {hoveredListing && (
          <motion.div
            key="floating-preview-frame"
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.24, ease: ZHA_EASE }}
            className="no-print hidden lg:block absolute top-0 left-0 z-20 w-[300px] pointer-events-none bg-[#0A0A0A] border border-[#0A0A0A] shadow-2xl overflow-hidden"
            aria-hidden="true"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredListing.id}
                  initial={{ opacity: 0.2, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.35, ease: ZHA_EASE }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={hoveredListing.gallery[0].image}
                    alt={hoveredListing.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="px-4 py-3 bg-[#0A0A0A] text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-neutral-400 truncate">
                  {hoveredListing.location}
                </p>
                <p className="text-xs font-medium text-white truncate mt-0.5">
                  Inspect Dossier &amp; Calculator
                </p>
              </div>
              <span className="font-mono text-xs text-white shrink-0 tabular-nums">
                {hoveredListing.grossYield.toFixed(1)}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
