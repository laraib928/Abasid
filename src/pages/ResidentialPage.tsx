import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ASSETS,
  BESPOKE_SERVICES,
  PACKAGE_MATRIX,
  RESIDENTIAL_STAGES,
} from '../data/abbasidData';

interface ResidentialPageProps {
  initialTier?: string;
  onNotify: (msg: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const TIERS = ['Essential', 'Complete', 'Premier'] as const;

const COMPLIANCE_BULLETS = [
  'Client Money Protection (CMP) scheme transparency',
  'Approved Property Redress Scheme membership',
  'Deposit protection & Prescribed Information coordination',
  'Right to Rent verification procedures',
  'Gas Safety, EICR & EPC renewal tracking assistance',
];

function getPortfolioTier(units: number) {
  if (units === 1) {
    return {
      band: 'Standard Single Property (1 Unit)',
      structure: 'Published staged fee schedule with transparent itemised statements.',
    };
  }
  if (units <= 4) {
    return {
      band: 'Portfolio Tier I (2–4 Units)',
      structure: 'Preferential multi-property fee review + unified landlord liaison.',
    };
  }
  if (units <= 9) {
    return {
      band: 'Portfolio Tier II (5–9 Units)',
      structure:
        'Preferential multi-property management rate + consolidated monthly portfolio statement.',
    };
  }
  if (units <= 19) {
    return {
      band: 'Portfolio Tier III (10–19 Units)',
      structure:
        'Dedicated portfolio account manager + quarterly asset condition & yield review.',
    };
  }
  return {
    band: 'Institutional & Block Tier (20+ Units)',
    structure:
      'Bespoke portfolio fee schedule, direct principal oversight, and custom compliance calendar.',
  };
}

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

function AnimatedNumber({
  value,
  prefix = '',
}: {
  value: number;
  prefix?: string;
}) {
  const prefersReduced = useReducedMotion();
  const mv = useMotionValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const controls = animate(mv, value, {
      duration: 0.75,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, mv, prefersReduced]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display.toLocaleString()}
    </span>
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
          src={ASSETS.residentialLuxury}
          alt="Monochrome luxury British residential apartment interior"
          className="h-full w-full object-cover"
          initial={prefersReduced ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.5, ease: EASE }}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />

      <motion.div
        style={prefersReduced ? undefined : { opacity: fade }}
        className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-24"
      >
        <Eyebrow n="01" light>
          Residential Property Management
        </Eyebrow>
        <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.96] sm:text-7xl lg:text-8xl">
          <SplitWords text="Choose your level" delay={0.35} />
          <br />
          <SplitWords
            text="of service."
            className="italic text-ink-foreground/70"
            delay={0.55}
          />
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <Reveal delay={0.75}>
            <p className="max-w-xl text-base font-light leading-relaxed text-ink-foreground/75">
              Rather than forcing every landlord into a single rigid contract, Abbasid offers
              staged management tiers and a transparent menu of individual services—with every
              inclusion, exclusion, and fee stated clearly.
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

function StageCard({
  stage,
  i,
}: {
  stage: (typeof RESIDENTIAL_STAGES)[number];
  i: number;
}) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
      onHoverStart={() => !prefersReduced && setOpen(true)}
      onHoverEnd={() => !prefersReduced && setOpen(false)}
      className="group relative overflow-hidden border-t border-border p-8 md:p-12 avoid-break"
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
        className={`relative transition-colors duration-500 ${
          !prefersReduced ? 'group-hover:text-ink-foreground' : ''
        }`}
      >
        <div className="flex items-start justify-between">
          <span
            className={`font-serif text-6xl leading-none text-foreground/15 transition-colors duration-500 sm:text-7xl ${
              !prefersReduced ? 'group-hover:text-ink-foreground/20' : ''
            }`}
          >
            {stage.index}
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors ${
              !prefersReduced ? 'group-hover:text-ink-foreground/60' : ''
            }`}
          >
            {stage.kicker}
          </span>
        </div>
        <h3 className="mt-6 font-serif text-2xl sm:text-3xl md:text-4xl">
          {stage.title}
        </h3>
        <ul className="mt-8 space-y-3">
          {stage.items.map((item, j) => (
            <motion.li
              key={item}
              initial={prefersReduced ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1 + 0.25 + j * 0.04,
                duration: 0.6,
                ease: EASE,
              }}
              className={`flex gap-4 text-sm font-light text-muted-foreground transition-colors ${
                !prefersReduced ? 'group-hover:text-ink-foreground/75' : ''
              }`}
            >
              <span className="mt-2.5 h-px w-4 shrink-0 bg-current" />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function MatrixCell({ status }: { status: 'Included' | 'Add-on' | '—' }) {
  if (status === 'Included') {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-background">
        <Check className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (status === 'Add-on') {
    return (
      <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        + Add-on
      </span>
    );
  }
  return <span className="text-muted-foreground/40">—</span>;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="group block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

const INPUT_CLS =
  'mt-2 w-full border-0 border-b border-border bg-transparent py-3 text-sm font-light outline-hidden transition-colors focus:border-foreground placeholder:text-muted-foreground/50';

export function ResidentialPage({ initialTier, onNotify }: ResidentialPageProps) {
  const prefersReduced = useReducedMotion();
  const initialTierIdx = Math.max(
    0,
    TIERS.findIndex((t) => t.toLowerCase() === (initialTier || 'Complete').toLowerCase()),
  );
  const [activeTierIdx, setActiveTierIdx] = useState(
    initialTierIdx === -1 ? 1 : initialTierIdx,
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [portfolioCount, setPortfolioCount] = useState(5);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyCount, setPropertyCount] = useState('1');
  const [selectedPackage, setSelectedPackage] = useState(initialTier || 'Complete');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLElement>(null);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimateTotal = useMemo(
    () =>
      BESPOKE_SERVICES.filter((s) => selectedIds.includes(s.id)).reduce(
        (sum, s) => sum + s.price,
        0,
      ),
    [selectedIds],
  );

  const portfolioBand = getPortfolioTier(portfolioCount);
  const sliderPct = ((portfolioCount - 1) / 24) * 100;

  const handlePrefillForm = () => {
    const names = BESPOKE_SERVICES.filter((s) => selectedIds.includes(s.id)).map(
      (s) => `${s.name} (£${s.price})`,
    );
    if (names.length > 0) {
      setSelectedPackage(`Bespoke Selection (Indicative £${estimateTotal})`);
      setDetails(`Selected bespoke services:\n- ${names.join('\n- ')}`);
    }
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      setFormError('Please enter your full name and a valid email address.');
      return;
    }
    setFormError('');
    onNotify(
      `Landlord registration submitted for ${fullName.trim()} (${selectedPackage}). We will respond with our written schedule.`,
    );
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setDetails('');
  };

  return (
    <div className="bg-background text-foreground">
      {/* 1. FULL-HEIGHT PARALLAX HERO */}
      <HeroSection />

      {/* 2. FOUR STAGED SERVICE CATEGORIES */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="02">Staged Architecture</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
            <SplitWords text="Four clear" />{' '}
            <SplitWords
              text="service stages."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>
          <div className="mt-6 grid md:grid-cols-2 md:[&>*:nth-child(odd)]:border-r lg:mt-8">
            {RESIDENTIAL_STAGES.map((stage, i) => (
              <StageCard key={stage.index} stage={stage} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PACKAGE COMPARISON MATRIX WITH SLIDING HIGHLIGHT */}
      <section className="bg-secondary py-24 lg:py-32 avoid-break">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="max-w-2xl">
              <Eyebrow n="03">Package Comparison</Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                <SplitWords text="Precisely what is included—" />
                <SplitWords
                  text="and what is not."
                  className="italic text-muted-foreground"
                  delay={0.15}
                />
              </h2>
              <Reveal delay={0.14}>
                <p className="mt-4 text-sm font-light text-muted-foreground">
                  Package names and rates are clearly documented in writing prior to
                  instruction.
                </p>
              </Reveal>
            </div>

            <div className="no-print relative flex self-start border border-border bg-background p-1 md:self-auto">
              {TIERS.map((tier, i) => {
                const active = activeTierIdx === i;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      setActiveTierIdx(i);
                      setSelectedPackage(tier);
                    }}
                    className={`relative z-10 cursor-pointer px-5 py-3 text-[11px] uppercase tracking-[0.25em] transition-colors ${
                      active ? 'text-background' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="residential-tier"
                        className="absolute inset-0 -z-10 bg-foreground"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    {tier}
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal className="mt-14 overflow-x-auto border border-border bg-background">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-6 text-left text-[10px] font-normal uppercase tracking-[0.3em] text-muted-foreground">
                    Service Feature
                  </th>
                  {TIERS.map((tier, i) => (
                    <th
                      key={tier}
                      className="relative w-44 p-6 text-center font-serif text-xl font-normal"
                    >
                      {activeTierIdx === i && (
                        <motion.span
                          layoutId="residential-col"
                          className="absolute inset-0 bg-secondary"
                          transition={{ type: 'spring', stiffness: 300, damping: 35 }}
                        />
                      )}
                      <span className="relative">
                        {tier}
                        {i === 1 && (
                          <span className="block font-sans text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                            Most selected
                          </span>
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PACKAGE_MATRIX.map((row, ri) => (
                  <motion.tr
                    key={row.feature}
                    initial={prefersReduced ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ri * 0.05, duration: 0.5, ease: EASE }}
                    className="border-b border-border transition-colors last:border-0 hover:bg-secondary/60"
                  >
                    <td className="p-6 font-light">{row.feature}</td>
                    {([row.essential, row.complete, row.premier] as const).map(
                      (status, idx) => (
                        <td
                          key={idx}
                          className={`p-6 text-center transition-colors ${
                            activeTierIdx === idx ? 'bg-secondary' : ''
                          }`}
                        >
                          <MatrixCell status={status} />
                        </td>
                      ),
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* 5. INTERACTIVE BESPOKE MENU OF SERVICES & STICKY ESTIMATE BAR */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="04">Bespoke Menu of Services</Eyebrow>
          <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl md:text-7xl">
              <SplitWords text="Pay only for" />{' '}
              <SplitWords
                text="what you need."
                className="italic text-muted-foreground"
                delay={0.15}
              />
            </h2>
            <div className="max-w-xs space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Transparent Fixed Fees
              </p>
              <p className="text-sm font-light text-muted-foreground">
                Select individual services without subscribing to a full package.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {BESPOKE_SERVICES.map((service, i) => {
              const selected = selectedIds.includes(service.id);
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => toggleService(service.id)}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.1 }}
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  className={`group flex cursor-pointer flex-col p-8 text-left transition-colors duration-500 ${
                    selected
                      ? 'bg-ink text-ink-foreground'
                      : 'bg-background text-foreground hover:bg-secondary/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-serif text-2xl leading-snug">{service.name}</h3>
                    <span className="shrink-0 font-serif text-2xl tabular-nums">
                      £{service.price}
                    </span>
                  </div>
                  <p
                    className={`mt-4 flex-1 text-sm font-light leading-relaxed ${
                      selected ? 'text-ink-foreground/70' : 'text-muted-foreground'
                    }`}
                  >
                    {service.desc}
                  </p>
                  <div
                    className={`mt-8 flex items-center justify-between border-t pt-4 text-[10px] uppercase tracking-[0.3em] ${
                      selected ? 'border-ink-foreground/20' : 'border-border'
                    }`}
                  >
                    <span>{selected ? 'Remove from Estimate' : 'Add to Estimate'}</span>
                    <motion.span
                      animate={{ rotate: selected ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="text-lg leading-none"
                    >
                      +
                    </motion.span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Sticky Live Bespoke Estimate Bar */}
          <motion.div
            layout={!prefersReduced}
            className="no-print sticky bottom-6 z-40 mt-10 grid grid-cols-1 items-center gap-6 bg-ink p-6 text-ink-foreground md:grid-cols-[minmax(0,1fr)_auto] md:p-8"
          >
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                Live Bespoke Estimate
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIds.length}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="mt-1 truncate text-sm text-ink-foreground/85"
                >
                  {selectedIds.length === 0
                    ? 'No individual add-ons selected yet. Choose any service above to build an indicative estimate.'
                    : `${selectedIds.length} individual service${
                        selectedIds.length > 1 ? 's' : ''
                      } selected for your written schedule.`}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-6 md:justify-end">
              <div className="text-left md:text-right">
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                  Indicative Total
                </div>
                <div className="font-serif text-4xl">
                  <AnimatedNumber value={estimateTotal} prefix="£" />
                </div>
              </div>
              <button
                type="button"
                onClick={handlePrefillForm}
                className="cursor-pointer whitespace-nowrap bg-ink-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-ink transition-opacity hover:opacity-90"
              >
                Pre-fill Registration Form
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. PORTFOLIO LANDLORDS DISCOUNT ESTIMATOR */}
      <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground lg:py-32 avoid-break">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-8 select-none font-serif text-[18rem] leading-none text-ink-foreground/[0.03] sm:text-[22rem]"
          initial={prefersReduced ? false : { x: 80 }}
          whileInView={{ x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          {portfolioCount}
        </motion.div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <Eyebrow n="05" light>
              Portfolio Landlords
            </Eyebrow>
            <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
              <SplitWords text="Multiple properties," />{' '}
              <SplitWords
                text="better rates."
                className="italic text-ink-foreground/70"
                delay={0.15}
              />
            </h2>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md font-light leading-relaxed text-ink-foreground/65">
                We reward multi-property portfolios and long-term management relationships
                with structured tiered discounts. Slide to estimate your portfolio tier.
              </p>
            </Reveal>
          </div>

          <Reveal className="border border-ink-foreground/15 p-8 sm:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                Number of Properties
              </span>
              <span className="font-serif text-4xl sm:text-5xl">
                {portfolioCount === 25 ? (
                  '25+ Properties'
                ) : (
                  <>
                    <AnimatedNumber value={portfolioCount} />{' '}
                    {portfolioCount === 1 ? 'Property' : 'Properties'}
                  </>
                )}
              </span>
            </div>

            <div className="relative mt-10 h-px bg-ink-foreground/20">
              <motion.div
                className="absolute inset-y-0 left-0 bg-ink-foreground"
                animate={{ width: `${sliderPct}%` }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 300, damping: 30 }
                }
              />
              <input
                type="range"
                min={1}
                max={25}
                value={portfolioCount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPortfolioCount(val);
                  setPropertyCount(val === 25 ? '25+' : String(val));
                }}
                aria-label="Number of properties"
                className="absolute -top-3 h-6 w-full cursor-pointer opacity-0"
              />
              <motion.div
                className="pointer-events-none absolute -top-2 h-4 w-4 -translate-x-1/2 rotate-45 bg-ink-foreground"
                animate={{ left: `${sliderPct}%` }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 300, damping: 30 }
                }
              />
            </div>

            <div className="mt-4 flex justify-between font-mono text-[10px] text-ink-foreground/45">
              <span>1</span>
              <span>5</span>
              <span>10</span>
              <span>15</span>
              <span>25+</span>
            </div>

            <div className="mt-10 grid gap-6 border-t border-ink-foreground/15 pt-8 sm:grid-cols-2">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                  Qualifying Band
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={portfolioBand.band}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="mt-2 font-serif text-2xl"
                  >
                    {portfolioBand.band}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                  Indicative Fee Structure
                </div>
                <div className="mt-2 text-sm font-light leading-relaxed text-ink-foreground/75">
                  {portfolioBand.structure}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. UK COMPLIANCE CLARITY + LANDLORD REGISTRATION FORM */}
      <section ref={formRef} id="register" className="bg-background py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-px border border-border bg-border lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col justify-between bg-ink p-8 text-ink-foreground sm:p-12">
            <div>
              <Eyebrow n="06" light>
                UK Regulatory &amp; Compliance Clarity
              </Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="Clear boundaries" />{' '}
                <SplitWords
                  text="on compliance."
                  className="italic text-ink-foreground/65"
                  delay={0.2}
                />
              </h2>
              <p className="mt-6 text-sm font-light leading-relaxed text-ink-foreground/70">
                UK residential lettings involve strict statutory requirements. Our
                operational processes make room for:
              </p>
              <ul className="mt-8 space-y-4">
                {COMPLIANCE_BULLETS.map((bullet, i) => (
                  <motion.li
                    key={bullet}
                    initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.2 + i * 0.08,
                      ease: EASE,
                      duration: 0.7,
                    }}
                    className="flex gap-4 border-b border-ink-foreground/10 pb-4 text-sm font-light text-ink-foreground/75"
                  >
                    <span className="font-serif italic text-ink-foreground/45">
                      0{i + 1}
                    </span>
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <p className="mt-10 border-t border-ink-foreground/15 pt-6 text-xs font-light leading-relaxed text-ink-foreground/50">
              Important: Compliance monitoring assistance does not mean Abbasid Property
              guarantees legal compliance on the landlord&rsquo;s behalf. Statutory
              obligations remain with the property owner.
            </p>
          </div>

          <div className="bg-background p-8 sm:p-12">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex h-full min-h-[420px] flex-col items-start justify-center"
                >
                  <span className="font-serif text-7xl">✓</span>
                  <h3 className="mt-6 font-serif text-4xl">Thank you.</h3>
                  <p className="mt-3 max-w-md font-light leading-relaxed text-muted-foreground">
                    Your landlord registration has been received. We will respond with our
                    written management schedule within one working day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 cursor-pointer border border-border px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={prefersReduced ? undefined : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Landlord Registration
                  </span>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                    Register your property or portfolio.
                  </h2>

                  <div className="mt-10 grid gap-8 sm:grid-cols-2">
                    <Field label="Full Name *">
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Email Address *">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.co.uk"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Phone Number">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+44 (0) ..."
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Number of Properties">
                      <input
                        type="text"
                        value={propertyCount}
                        onChange={(e) => setPropertyCount(e.target.value)}
                        className={INPUT_CLS}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Selected Package / Bespoke Services">
                        <input
                          type="text"
                          value={selectedPackage}
                          onChange={(e) => setSelectedPackage(e.target.value)}
                          className={INPUT_CLS}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Property Details / Message">
                        <textarea
                          rows={4}
                          value={details}
                          onChange={(e) => setDetails(e.target.value)}
                          placeholder="Location, property type, current tenancy status, and preferred management stage..."
                          className={`${INPUT_CLS} resize-none`}
                        />
                      </Field>
                    </div>
                  </div>

                  {formError && (
                    <p className="mt-6 border border-border bg-secondary px-4 py-3 text-xs text-foreground">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group relative mt-10 inline-flex cursor-pointer items-center gap-4 overflow-hidden bg-ink px-8 py-5 text-[11px] uppercase tracking-[0.3em] text-ink-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Register as Landlord</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
