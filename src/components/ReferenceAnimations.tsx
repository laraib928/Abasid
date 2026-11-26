import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ZHA_EASE } from './ArchitecturalMotion';

/* ==================== 1. 3D MONOCHROME WIREFRAME ARCHITECTURAL RIBBON (HERO 00:00–00:04) ==================== */
export function WireframeRibbonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      targetMouseX = nx * 28;
      targetMouseY = ny * 20;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const SEGMENTS = 38;
    const HALF_W = 54;
    const HALF_H = 38;
    const startTime = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 0 : (now - startTime) * 0.00055;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Compute sweeping S-curve architectural tunnel centerline on the right side
      const rings: { x: number; y: number; z: number }[][] = [];
      const centerBaseX = width * 0.72 + mouseX;
      const amplitudeX = Math.min(width * 0.16, 210);

      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        const y = -80 + u * (height + 180);
        // Sweeping architectural S-curve matching reference video
        const phase = u * Math.PI * 2.15 - t * 1.4;
        const cx =
          centerBaseX +
          Math.sin(phase) * amplitudeX +
          Math.cos(u * Math.PI * 1.2 + t * 0.6) * 32;
        const cz = Math.cos(phase) * 95 + mouseY * 1.4;

        // Tangent for perpendicular square cross-section rotation
        const twist = u * 1.4 + t * 0.9;
        const cosT = Math.cos(twist);
        const sinT = Math.sin(twist);

        const cornersLocal = [
          [-HALF_W, -HALF_H],
          [HALF_W, -HALF_H],
          [HALF_W, HALF_H],
          [-HALF_W, HALF_H],
        ];

        const ring = cornersLocal.map(([lx, ly]) => {
          // Rotate in XZ/YZ slightly for sculptural 3D ribbon feel
          const rx = lx * cosT - ly * sinT * 0.45;
          const ry = ly * 0.85;
          const rz = lx * sinT + ly * cosT * 0.6;
          const depth = 620 / (620 - (cz + rz));
          return {
            x: cx + rx * depth,
            y: y + ry * depth * 0.55,
            z: cz + rz,
          };
        });
        rings.push(ring);
      }

      // Draw longitudinal edges & cross-section frames with crisp monochrome depth shading
      ctx.lineWidth = 1.05;

      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        const avgZ = (ring[0].z + ring[1].z + ring[2].z + ring[3].z) / 4;
        const alpha = Math.max(0.14, Math.min(0.68, 0.38 + avgZ / 260));

        // Cross-section rectangular rib
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(ring[0].x, ring[0].y);
        ctx.lineTo(ring[1].x, ring[1].y);
        ctx.lineTo(ring[2].x, ring[2].y);
        ctx.lineTo(ring[3].x, ring[3].y);
        ctx.closePath();
        ctx.stroke();

        // Diagonal structural truss every 3rd segment for subtle architectural precision
        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(212, 212, 212, ${(alpha * 0.32).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(ring[0].x, ring[0].y);
          ctx.lineTo(ring[2].x, ring[2].y);
          ctx.stroke();
        }

        // Longitudinal rails connecting ring i to ring i+1
        if (i < rings.length - 1) {
          const next = rings[i + 1];
          for (let c = 0; c < 4; c++) {
            const edgeAlpha = Math.max(0.16, Math.min(0.82, 0.48 + ring[c].z / 210));
            ctx.strokeStyle = `rgba(255, 255, 255, ${edgeAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(ring[c].x, ring[c].y);
            ctx.lineTo(next[c].x, next[c].y);
            ctx.stroke();
          }
        }
      }

      // Subtle glowing pulse node traveling along rail 0
      const pulsePos = ((t * 14) % SEGMENTS + SEGMENTS) % SEGMENTS;
      const pIdx = Math.floor(pulsePos);
      const frac = pulsePos - pIdx;
      if (pIdx < rings.length - 1) {
        const a = rings[pIdx][0];
        const b = rings[pIdx + 1][0];
        const px = a.x + (b.x - a.x) * frac;
        const py = a.y + (b.y - a.y) * frac;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="no-print absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ==================== 2. SCROLL-ILLUMINATED WORD-BY-WORD STATEMENT (00:05–00:06) ==================== */
interface ScrollHighlightTextProps {
  text: string;
  className?: string;
  as?: 'p' | 'span';
}

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] motion-print-safe">
      {word}
    </motion.span>
  );
}

export function ScrollHighlightText({
  text,
  className = '',
  as = 'p',
}: ScrollHighlightTextProps) {
  const pRef = useRef<HTMLParagraphElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: as === 'span' ? spanRef : pRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const words = useMemo(() => text.split(' '), [text]);

  if (as === 'span') {
    return (
      <span ref={spanRef} className={className}>
        {words.map((word, idx) => {
          const start = idx / words.length;
          const end = Math.min(1, start + 1.4 / words.length);
          return (
            <ScrollWord
              key={`${word}-${idx}`}
              word={word}
              range={[start, end]}
              progress={scrollYProgress}
            />
          );
        })}
      </span>
    );
  }

  return (
    <p ref={pRef} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}

/* ==================== 3. SCROLL-DRIVEN CONVERGENCE SPLINES SECTION (00:07–00:15) ==================== */
interface ScrollConvergenceSectionProps {
  onEnquire: () => void;
  onExploreAbout: () => void;
}

export function ScrollConvergenceSection({
  onEnquire,
  onExploreAbout,
}: ScrollConvergenceSectionProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  // Progressive drawing of the 4 architectural splines converging into 1 focal node
  const path1 = useTransform(scrollYProgress, [0.02, 0.55], [0, 1]);
  const path2 = useTransform(scrollYProgress, [0.1, 0.62], [0, 1]);
  const path3 = useTransform(scrollYProgress, [0.18, 0.68], [0, 1]);
  const path4 = useTransform(scrollYProgress, [0.26, 0.74], [0, 1]);

  // Node labels fade in progressively then smoothly converge into the central hub
  const label1Opacity = useTransform(scrollYProgress, [0.12, 0.24, 0.68, 0.78], [0, 1, 1, 0]);
  const label2Opacity = useTransform(scrollYProgress, [0.2, 0.32, 0.68, 0.78], [0, 1, 1, 0]);
  const label3Opacity = useTransform(scrollYProgress, [0.28, 0.4, 0.68, 0.78], [0, 1, 1, 0]);
  const label4Opacity = useTransform(scrollYProgress, [0.34, 0.46, 0.68, 0.78], [0, 1, 1, 0]);

  const hubScale = useTransform(scrollYProgress, [0.65, 0.82], [0.6, 1.15]);
  const hubOpacity = useTransform(scrollYProgress, [0.55, 0.74], [0.25, 1]);

  // Switch State A to State B with a scroll-driven crossfade.
  // Both must never be visible above 0.3 opacity at the same time.
  const stateAOpacity = useTransform(scrollYProgress, [0.0, 0.35, 0.45], [1, 1, 0]);
  const stateAY = useTransform(scrollYProgress, [0.35, 0.45], [0, -20]);
  const stateAVisibility = useTransform(scrollYProgress, (v) => (v >= 0.45 ? 'hidden' : 'visible'));
  const stateAPointerEvents = useTransform(scrollYProgress, (v) => (v >= 0.45 ? 'none' : 'auto'));

  const stateBOpacity = useTransform(scrollYProgress, [0.55, 0.65, 1.0], [0, 1, 1]);
  const stateBY = useTransform(scrollYProgress, [0.55, 0.65], [20, 0]);
  const stateBVisibility = useTransform(scrollYProgress, (v) => (v < 0.55 ? 'hidden' : 'visible'));
  const stateBPointerEvents = useTransform(scrollYProgress, (v) => (v < 0.55 ? 'none' : 'auto'));

  return (
    <section
      id="section-philosophy"
      ref={wrapperRef}
      className="relative bg-[#0A0A0A] text-white h-[240vh] border-b border-neutral-800"
    >
      <div className="sticky top-0 h-[100svh] min-h-[100svh] overflow-hidden flex items-center justify-center">
        <div className="max-w-[1400px] w-full mx-auto px-6 lg:px-10 grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 min-[900px]:gap-12 items-center">
          {/* Left: Animated Monochrome Bezier Convergence Graphic (Max height 40vh on mobile) */}
          <div className="min-[900px]:col-span-7 relative flex items-center justify-center w-full max-h-[40vh] min-[900px]:max-h-none">
            <svg
              viewBox="0 0 760 440"
              className="w-full max-h-[38vh] min-[900px]:max-h-none h-auto overflow-visible"
              aria-label="Four Abbasid consultancy pillars converging into unified stewardship"
            >
              {/* Subtle vertical architectural grid lines */}
              <line x1="190" y1="20" x2="190" y2="420" stroke="#262626" strokeWidth="0.75" strokeDasharray="3 6" />
              <line x1="420" y1="20" x2="420" y2="420" stroke="#262626" strokeWidth="0.75" strokeDasharray="3 6" />
              <line x1="660" y1="20" x2="660" y2="420" stroke="#262626" strokeWidth="0.75" strokeDasharray="3 6" />

              {/* Curve 1: Ownership */}
              <motion.path
                d="M -20 90 C 170 40, 380 185, 660 220"
                fill="none"
                stroke="#E5E5E5"
                strokeWidth="1.25"
                style={{ pathLength: path1 }}
                className="motion-print-safe"
              />
              {/* Curve 2: Management */}
              <motion.path
                d="M -20 190 C 190 120, 410 250, 660 220"
                fill="none"
                stroke="#A3A3A3"
                strokeWidth="1.15"
                style={{ pathLength: path2 }}
                className="motion-print-safe"
              />
              {/* Curve 3: Governance */}
              <motion.path
                d="M -20 295 C 210 340, 400 180, 660 220"
                fill="none"
                stroke="#D4D4D4"
                strokeWidth="1.2"
                style={{ pathLength: path3 }}
                className="motion-print-safe"
              />
              {/* Curve 4: Acquisitions */}
              <motion.path
                d="M -20 380 C 220 355, 430 265, 660 220"
                fill="none"
                stroke="#737373"
                strokeWidth="1.1"
                style={{ pathLength: path4 }}
                className="motion-print-safe"
              />

              {/* Labeled Pillar Nodes */}
              <motion.g style={{ opacity: label1Opacity }} className="motion-print-safe">
                <circle cx="190" cy="92" r="3.5" fill="#FFFFFF" />
                <text
                  x="190"
                  y="74"
                  textAnchor="middle"
                  fill="#D4D4D4"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.8"
                >
                  OWNERSHIP
                </text>
              </motion.g>

              <motion.g style={{ opacity: label2Opacity }} className="motion-print-safe">
                <circle cx="315" cy="182" r="3.5" fill="#FFFFFF" />
                <text
                  x="315"
                  y="164"
                  textAnchor="middle"
                  fill="#A3A3A3"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.8"
                >
                  MANAGEMENT
                </text>
              </motion.g>

              <motion.g style={{ opacity: label3Opacity }} className="motion-print-safe">
                <circle cx="245" cy="296" r="3.5" fill="#FFFFFF" />
                <text
                  x="245"
                  y="320"
                  textAnchor="middle"
                  fill="#D4D4D4"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.8"
                >
                  GOVERNANCE
                </text>
              </motion.g>

              <motion.g style={{ opacity: label4Opacity }} className="motion-print-safe">
                <circle cx="420" cy="292" r="3.5" fill="#FFFFFF" />
                <text
                  x="420"
                  y="316"
                  textAnchor="middle"
                  fill="#A3A3A3"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.8"
                >
                  ACQUISITIONS
                </text>
              </motion.g>

              {/* Central Convergence Point */}
              <motion.g
                style={{
                  opacity: hubOpacity,
                  scale: hubScale,
                  transformOrigin: '660px 220px',
                }}
                className="motion-print-safe"
              >
                <circle cx="660" cy="220" r="24" fill="none" stroke="#404040" strokeWidth="1" />
                <circle cx="660" cy="220" r="12" fill="none" stroke="#A3A3A3" strokeWidth="1" />
                <circle cx="660" cy="220" r="5" fill="#FFFFFF" />
                <text
                  x="660"
                  y="184"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="2.2"
                >
                  ABBASID
                </text>
              </motion.g>
            </svg>
          </div>

          {/* Right: One text slot that shows only ONE state at a time in one container */}
          <div className="min-[900px]:col-span-5 relative w-full min-h-[380px] sm:min-h-[420px] flex items-center">
            {/* State A (start of scroll) */}
            <motion.div
              style={{
                opacity: stateAOpacity,
                y: stateAY,
                visibility: stateAVisibility,
                pointerEvents: stateAPointerEvents,
              }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex flex-col justify-center text-left"
            >
              <p className="font-mono text-[11px] text-neutral-400 tracking-[0.16em] uppercase mb-4">
                01 - Lived experience
              </p>
              <p
                className="font-serif text-white font-light leading-snug max-w-[560px]"
                style={{
                  fontSize: 'clamp(28px, 3vw, 44px)',
                }}
              >
                We turn decades of practical ownership into structured residential, commercial and evidenced investment clarity.
              </p>
              <p className="font-mono text-xs text-neutral-500 tracking-[0.12em] mt-10">
                Scroll to converge pillars ↓
              </p>
            </motion.div>

            {/* State B (after lines converge) */}
            <motion.div
              style={{
                opacity: stateBOpacity,
                y: stateBY,
                visibility: stateBVisibility,
                pointerEvents: stateBPointerEvents,
              }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex flex-col justify-center text-left"
            >
              <p className="font-mono text-[11px] text-neutral-400 tracking-[0.16em] uppercase mb-3">
                Unified stewardship
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white font-light leading-tight">
                Clarity begins <span className="italic text-neutral-200">here.</span>
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light max-w-[560px] mt-6">
                Every landlord, tenant, commercial owner, and investor receives transparent
                schedules, clear contractual boundaries, and honest advice without pressure.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-9">
                <button
                  type="button"
                  onClick={onEnquire}
                  className="inline-flex items-center gap-3 px-6 py-3.5 border border-neutral-500 hover:border-white text-white text-xs font-mono tracking-[0.12em] transition-colors cursor-pointer uppercase bg-transparent"
                >
                  <span>Start an enquiry</span>
                  <span className="w-6 h-6 bg-white text-[#0A0A0A] inline-flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onExploreAbout}
                  className="text-xs text-neutral-400 hover:text-white border-b border-neutral-700 hover:border-white pb-1 transition-colors cursor-pointer font-mono"
                >
                  Founder Archive
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== 4. LIVE ANIMATED WIREFRAME CARD VISUALS (00:17–00:20) ==================== */
interface DivisionWireframeVisualProps {
  variant: 'network' | 'dials' | 'curve';
}

export function DivisionWireframeVisual({ variant }: DivisionWireframeVisualProps) {
  if (variant === 'network') {
    const nodes = [
      { cx: 52, cy: 76 },
      { cx: 112, cy: 42 },
      { cx: 175, cy: 96 },
      { cx: 238, cy: 52 },
      { cx: 292, cy: 112 },
      { cx: 128, cy: 122 },
      { cx: 224, cy: 128 },
    ];
    const links: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [5, 2],
      [2, 6],
      [6, 4],
      [1, 3],
    ];
    return (
      <div className="w-full h-44 bg-[#0D0D0D] border-b border-neutral-800 flex items-center justify-center p-4 overflow-hidden">
        <svg viewBox="0 0 340 160" className="w-full h-full" aria-hidden="true">
          {links.map(([a, b], idx) => (
            <motion.line
              key={`${a}-${b}`}
              x1={nodes[a].cx}
              y1={nodes[a].cy}
              x2={nodes[b].cx}
              y2={nodes[b].cy}
              stroke="#525252"
              strokeWidth="1"
              initial={{ pathLength: 0.4, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: [0.35, 0.85, 0.35] }}
              transition={{
                duration: 3.4,
                delay: idx * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
          {nodes.map((n, idx) => (
            <motion.g key={idx}>
              <motion.circle
                cx={n.cx}
                cy={n.cy}
                r={idx === 2 ? 12 : 7}
                fill="none"
                stroke="#404040"
                strokeWidth="0.9"
                animate={{ scale: [1, 1.28, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{
                  duration: 2.8,
                  delay: idx * 0.35,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
              />
              <circle cx={n.cx} cy={n.cy} r={idx === 2 ? 3.5 : 2.5} fill="#FFFFFF" />
            </motion.g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'dials') {
    const dials = [
      { value: '04', label: 'STAGES', pct: 0.78 },
      { value: '10', label: 'SCOPE', pct: 0.9 },
      { value: 'FRI', label: 'CLARITY', pct: 0.68 },
    ];
    return (
      <div className="w-full h-44 bg-[#0D0D0D] border-b border-neutral-800 flex items-center justify-center gap-6 px-4">
        {dials.map((d, idx) => {
          const r = 30;
          const circ = 2 * Math.PI * r;
          return (
            <div key={d.label} className="flex flex-col items-center gap-2">
              <div className="relative w-[72px] h-[72px] flex items-center justify-center">
                <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="36"
                    cy="36"
                    r={r}
                    fill="none"
                    stroke="#262626"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="36"
                    cy="36"
                    r={r}
                    fill="none"
                    stroke="#E5E5E5"
                    strokeWidth="2"
                    strokeDasharray={circ}
                    initial={{ strokeDashoffset: circ }}
                    whileInView={{ strokeDashoffset: circ * (1 - d.pct) }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: idx * 0.16, ease: ZHA_EASE }}
                  />
                </svg>
                <span className="absolute font-mono text-sm text-white tabular-nums">
                  {d.value}
                </span>
              </div>
              <span className="font-mono text-[9px] text-neutral-500 tracking-[0.14em]">
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // variant === 'curve' (Investment & Acquisitions exponential yield curve)
  return (
    <div className="w-full h-44 bg-[#0D0D0D] border-b border-neutral-800 flex items-center justify-center p-4">
      <svg viewBox="0 0 340 160" className="w-full h-full" aria-hidden="true">
        {/* Subtle grid */}
        {[35, 75, 115, 145].map((y) => (
          <line key={y} x1="20" y1={y} x2="320" y2={y} stroke="#202020" strokeWidth="0.75" />
        ))}
        {[60, 130, 200, 270].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="145" stroke="#202020" strokeWidth="0.75" />
        ))}
        {/* Smooth Monochrome Growth Curve */}
        <motion.path
          d="M 24 136 C 95 134, 155 124, 212 86 C 254 58, 286 38, 316 26"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.35, ease: ZHA_EASE }}
          className="motion-print-safe"
        />
        {/* Secondary benchmark curve */}
        <motion.path
          d="M 24 138 C 110 132, 195 106, 316 74"
          fill="none"
          stroke="#525252"
          strokeWidth="1"
          strokeDasharray="3 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: ZHA_EASE }}
        />
        {/* Highlighted evidenced coordinate nodes */}
        {[
          { cx: 130, cy: 124 },
          { cx: 212, cy: 86 },
          { cx: 290, cy: 36 },
        ].map((pt, idx) => (
          <motion.circle
            key={idx}
            cx={pt.cx}
            cy={pt.cy}
            r="3.2"
            fill="#FFFFFF"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 + idx * 0.18, duration: 0.3 }}
          />
        ))}
      </svg>
    </div>
  );
}

/* ==================== 5. SIGNATURE MONOCHROME SHUTTER DISSOLVE TRANSITION (REFERENCE VIDEO 00:21–00:22) ==================== */
interface PixelBlockTransitionProps {
  fromDark?: boolean;
}

const SHUTTER_CELLS = Array.from({ length: 32 }, (_, idx) => {
  const row = Math.floor(idx / 8);
  const col = idx % 8;
  const hash = ((row * 19 + col * 11) % 7) * 0.022;
  const delay = Number((row * 0.028 + hash).toFixed(3));
  return { idx, delay };
});

export function PixelBlockTransition({ fromDark = true }: PixelBlockTransitionProps) {
  const blockColor = fromDark ? '#0A0A0A' : '#FFFFFF';

  return (
    <div
      className="no-print absolute top-0 inset-x-0 h-24 sm:h-32 overflow-hidden select-none pointer-events-none z-10"
      aria-hidden="true"
    >
      {/* Staggered 8x4 monochrome shutter block dissolve matching Investment page entrance */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-4 w-full h-full pointer-events-none">
        {SHUTTER_CELLS.map((cell) => (
          <motion.div
            key={cell.idx}
            style={{ backgroundColor: blockColor }}
            className="w-full h-full will-change-transform"
            initial={{ opacity: 1, scale: 1.02 }}
            whileInView={{ opacity: 0, scale: 0.92 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: cell.delay,
              ease: ZHA_EASE,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ==================== 6. CLOSING HORIZON ARC + WORD REVEAL CTA (00:25–00:28) ==================== */
interface ClosingArcCTAProps {
  onEnquire: () => void;
}

export function ClosingArcCTA({ onEnquire }: ClosingArcCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'center 0.52'],
  });

  const arcScale = useTransform(scrollYProgress, [0, 1], [0.84, 1.02]);
  const arcOpacity = useTransform(scrollYProgress, [0, 0.7], [0.15, 0.65]);

  return (
    <section
      id="section-contact"
      ref={sectionRef}
      className="relative py-16 lg:py-[88px] bg-[#0A0A0A] text-white overflow-hidden border-t border-neutral-800"
    >
      {/* Concentric Architectural Horizon Arcs (Reference Video 00:27) */}
      <motion.div
        style={{ scale: arcScale, opacity: arcOpacity }}
        className="no-print pointer-events-none absolute inset-0 flex items-center justify-center motion-print-safe"
        aria-hidden="true"
      >
        <div className="w-[720px] h-[720px] sm:w-[960px] sm:h-[960px] rounded-full border border-neutral-700/80 flex items-center justify-center">
          <div className="w-[500px] h-[500px] sm:w-[680px] sm:h-[680px] rounded-full border border-neutral-800/90 flex items-center justify-center">
            <div className="w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] rounded-full border border-neutral-800/50" />
          </div>
        </div>
      </motion.div>

      {/* Center Monumental CTA */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center space-y-7">
        <p className="font-mono text-[11px] text-neutral-400 tracking-[0.2em]">
          ABBASID PROPERTY · UK CONSULTANCY
        </p>

        <h2 className="font-serif text-5xl sm:text-7xl font-normal leading-[1.04] text-white">
          <ScrollHighlightText as="span" text="Let us talk property." className="inline" />
        </h2>

        <p className="text-sm sm:text-base text-neutral-300 font-light max-w-xl mx-auto leading-relaxed">
          Whether you own a single residential flat, a commercial parade, or are seeking evidenced
          acquisitions, we offer clear advice without pressure.
        </p>

        <div className="pt-4">
          <button
            type="button"
            onClick={onEnquire}
            className="inline-flex items-center gap-4 px-7 py-3.5 border border-neutral-600 hover:border-white bg-[#0A0A0A]/80 text-white text-xs font-mono tracking-[0.12em] transition-colors cursor-pointer"
          >
            <span>START AN ENQUIRY</span>
            <span className="w-7 h-7 bg-white text-[#0A0A0A] inline-flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ==================== 7. LEFT-RAIL STICKY SECTION NAVIGATOR (IN-FLOW, ZERO OVERLAP) ==================== */
export interface SectionNavAnchor {
  id: string;
  label: string;
  dark: boolean;
}

interface SideRailSectionNavProps {
  sections: SectionNavAnchor[];
}

export function SideRailSectionNav({ sections }: SideRailSectionNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.05, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Page sections"
      className="no-print min-[980px]:sticky min-[980px]:top-0 min-[980px]:h-screen min-[980px]:flex min-[980px]:flex-col min-[980px]:justify-end min-[980px]:pb-16 min-[980px]:pt-[104px] py-6 border-y border-white/15 min-[980px]:border-y-0"
    >
      <nav
        aria-label="Section index"
        className="flex flex-row flex-wrap min-[980px]:flex-col items-start gap-x-2 gap-y-2 min-[980px]:gap-1.5"
      >
        {sections.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`px-2.5 py-1 font-mono text-[10.5px] tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${isActive
                ? 'bg-white text-[#0A0A0A] font-medium'
                : 'text-neutral-400 hover:text-white'
                }`}
            >
              {sec.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
