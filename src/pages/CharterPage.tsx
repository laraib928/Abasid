import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ASSETS,
  CHARTER_MATRIX,
  CHARTER_PRINCIPLES,
  RESOLUTION_WORKFLOW,
} from '../data/abbasidData';

interface CharterPageProps {
  onOpenEnquiry: (subject?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function SplitWords({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span className={className}>
      {text.split(' ').map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: EASE, delay: delay + i * 0.05 }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Eyebrow({
  n,
  children,
  light = false,
}: {
  n: string;
  children: ReactNode;
  light?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <div
      className={`flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] ${
        light ? 'text-ink-foreground/60' : 'text-muted-foreground'
      }`}
    >
      <span className="font-serif text-base italic tracking-normal">{n}</span>
      {prefersReduced ? (
        <span
          className={`h-px w-12 ${
            light ? 'bg-ink-foreground/40' : 'bg-foreground/30'
          }`}
        />
      ) : (
        <motion.span
          className={`h-px w-12 origin-left ${
            light ? 'bg-ink-foreground/40' : 'bg-foreground/30'
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE }}
        />
      )}
      {children}
    </div>
  );
}

function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[680px] overflow-hidden bg-ink text-ink-foreground"
    >
      <motion.div
        style={prefersReduced ? undefined : { y, scale }}
        className="absolute inset-0"
      >
        <motion.img
          src={ASSETS.heroArchitectural}
          alt="Monochrome architectural facade representing The Abbasid Charter"
          className="h-full w-full object-cover opacity-35"
          initial={prefersReduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.5, ease: EASE }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/40" />

      <motion.div
        style={prefersReduced ? undefined : { opacity: fade }}
        className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-24"
      >
        <Eyebrow n="01" light>
          The Abbasid Charter
        </Eyebrow>
        <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.96] sm:text-7xl lg:text-8xl">
          <SplitWords text="A well-managed home is" delay={0.35} />
          <br />
          <SplitWords
            text="a shared responsibility."
            className="italic text-ink-foreground/70"
            delay={0.55}
          />
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <Reveal delay={0.75}>
            <p className="max-w-xl text-base font-light leading-relaxed text-ink-foreground/75">
              Many letting websites speak exclusively to landlords. Our philosophy is
              different: sustainable property management must serve both the owner who
              invests in the property and the tenant who calls it home.
            </p>
          </Reveal>

          {!prefersReduced && (
            <Reveal
              delay={0.95}
              className="hidden items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-ink-foreground/60 md:flex"
            >
              <span>Scroll</span>
              <span className="relative h-16 w-px overflow-hidden bg-ink-foreground/20">
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-ink-foreground"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </span>
            </Reveal>
          )}
        </div>
      </motion.div>
    </section>
  );
}

function PrincipleCard({
  item,
  i,
}: {
  item: (typeof CHARTER_PRINCIPLES)[number];
  i: number;
}) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: EASE, delay: (i % 4) * 0.08 }}
      onHoverStart={() => !prefersReduced && setOpen(true)}
      onHoverEnd={() => !prefersReduced && setOpen(false)}
      className="group relative overflow-hidden bg-background p-7 sm:p-8 avoid-break"
    >
      {!prefersReduced && (
        <motion.div
          className="absolute inset-0 origin-bottom bg-ink"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: open ? 1 : 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
      )}
      <div
        className={`relative space-y-4 transition-colors duration-500 ${
          !prefersReduced ? 'group-hover:text-ink-foreground' : ''
        }`}
      >
        <span
          className={`block font-serif text-4xl leading-none text-foreground/15 transition-colors duration-500 ${
            !prefersReduced ? 'group-hover:text-ink-foreground/25' : ''
          }`}
        >
          {item.index}
        </span>
        <h3 className="font-serif text-2xl leading-snug">{item.title}</h3>
        <p
          className={`text-sm font-light leading-relaxed text-muted-foreground transition-colors ${
            !prefersReduced ? 'group-hover:text-ink-foreground/75' : ''
          }`}
        >
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

export function CharterPage({ onOpenEnquiry }: CharterPageProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="bg-background text-foreground">
      {/* 1. FULL-HEIGHT PARALLAX HERO */}
      <HeroSection />

      {/* 2. EIGHT CORE PRINCIPLES */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="02">Foundational Standards</Eyebrow>
          <h2 className="mt-8 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            <SplitWords text="Eight core" />{' '}
            <SplitWords
              text="principles."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {CHARTER_PRINCIPLES.map((item, i) => (
              <PrincipleCard key={item.index} item={item} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE-WAY MUTUAL RESPONSIBILITY MATRIX */}
      <section className="bg-secondary py-24 lg:py-32 avoid-break">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="03">Mutual Responsibility</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            <SplitWords text="Three-way" />{' '}
            <SplitWords
              text="accountability."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border lg:grid-cols-3">
            {CHARTER_MATRIX.map((col, idx) => {
              const isDark = idx === 0;
              return (
                <Reveal key={col.party} delay={idx * 0.1} className="h-full">
                  <div
                    className={`flex h-full flex-col space-y-6 p-8 sm:p-10 ${
                      isDark
                        ? 'bg-ink text-ink-foreground'
                        : 'bg-background text-foreground'
                    }`}
                  >
                    <div
                      className={`border-b pb-5 ${
                        isDark ? 'border-ink-foreground/15' : 'border-border'
                      }`}
                    >
                      <p
                        className={`font-serif text-3xl leading-none ${
                          isDark ? 'text-ink-foreground/25' : 'text-foreground/20'
                        }`}
                      >
                        {col.index}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl">{col.party}</h3>
                    </div>

                    <ul
                      className={`space-y-3.5 text-sm font-light ${
                        isDark ? 'text-ink-foreground/80' : 'text-muted-foreground'
                      }`}
                    >
                      {col.points.map((pt, j) => (
                        <motion.li
                          key={pt}
                          initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: idx * 0.1 + 0.15 + j * 0.04,
                            duration: 0.5,
                            ease: EASE,
                          }}
                          className="flex items-start gap-3"
                        >
                          <span className="mt-2.5 h-px w-3.5 shrink-0 bg-current opacity-40" />
                          <span>{pt}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Monumental Pull Quote */}
          <Reveal delay={0.12}>
            <blockquote className="mt-14 border border-border bg-background px-8 py-14 text-center sm:px-14">
              <p className="mx-auto max-w-4xl font-serif text-3xl italic leading-tight sm:text-4xl lg:text-5xl">
                &ldquo;We never promise a standard of service that depends on
                cooperation we cannot control.&rdquo;
              </p>
              <footer className="mt-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                The Abbasid Mutual Commitment Principle
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 5. MAINTENANCE & DISAGREEMENT RESOLUTION WORKFLOW */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="04">Operational Process</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            <SplitWords text="Maintenance & disagreement" />{' '}
            <SplitWords
              text="resolution."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {RESOLUTION_WORKFLOW.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08} className="h-full">
                <div className="flex h-full flex-col space-y-4 bg-background p-8 transition-colors duration-300 hover:bg-secondary/60">
                  <p className="font-serif text-3xl leading-none text-foreground/20">
                    {item.step}
                  </p>
                  <h3 className="font-serif text-2xl">{item.title}</h3>
                  <p className="text-sm font-light leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UK REGULATORY & REDRESS FRAMEWORK */}
      <section className="bg-ink py-24 text-ink-foreground lg:py-32">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 lg:flex-row lg:items-end lg:px-10">
          <div className="max-w-3xl">
            <Eyebrow n="05" light>
              UK Regulatory &amp; Redress Framework
            </Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">
              <SplitWords text="Accountability backed by" />{' '}
              <SplitWords
                text="recognised UK schemes."
                className="italic text-ink-foreground/65"
                delay={0.15}
              />
            </h2>
            <Reveal delay={0.14}>
              <p className="mt-6 text-sm font-light leading-relaxed text-ink-foreground/75 sm:text-base">
                Our operational structure accommodates UK Client Money Protection (CMP),
                independent Property Redress Scheme membership, tenancy deposit
                protection, Right to Rent verification, and clear written terms of
                business. Formal registration numbers are displayed in our persistent
                compliance footer upon final launch.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <button
              type="button"
              onClick={() => onOpenEnquiry('The Abbasid Charter & Compliance')}
              className="group inline-flex cursor-pointer items-center gap-3 self-start whitespace-nowrap bg-ink-foreground px-7 py-4 text-[11px] uppercase tracking-[0.25em] text-ink transition-opacity hover:opacity-90 lg:self-auto"
            >
              <span>Ask About Our Charter</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
