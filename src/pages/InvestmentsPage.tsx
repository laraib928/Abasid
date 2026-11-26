import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ASSETS,
  INVESTMENT_LISTINGS,
  SOURCING_STEPS,
  type InvestmentListing,
} from '../data/abbasidData';
import { HoverPreviewIndex } from '../components/ArchitecturalMotion';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface InvestmentsPageProps {
  onOpenProperty: (listing: InvestmentListing) => void;
  onNotify: (msg: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const PROPERTY_TYPES = [
  'All Types',
  'Commercial',
  'Residential',
  'High-Yield',
  'Development',
  'Off-Market',
] as const;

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
          src={ASSETS.investmentSkyline}
          alt="Monochrome waterfront architecture in Salford Quays and Greater Manchester"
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
          Investment, Sales &amp; Acquisitions
        </Eyebrow>
        <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.96] sm:text-7xl lg:text-8xl">
          <SplitWords text="Opportunities," delay={0.35} />
          <br />
          <SplitWords
            text="properly evidenced."
            className="italic text-ink-foreground/70"
            delay={0.55}
          />
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <Reveal delay={0.75}>
            <p className="max-w-xl text-base font-light leading-relaxed text-ink-foreground/75">
              High-yield commercial and residential investments, acquisitions, sourcing,
              development sites, and discreet off-market introductions.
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

function SourcingStepCard({
  step,
  i,
}: {
  step: (typeof SOURCING_STEPS)[number];
  i: number;
}) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: EASE, delay: i * 0.1 }}
      onHoverStart={() => !prefersReduced && setOpen(true)}
      onHoverEnd={() => !prefersReduced && setOpen(false)}
      className="group relative overflow-hidden bg-background p-8 sm:p-10 avoid-break"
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
          className={`block font-serif text-5xl leading-none text-foreground/15 transition-colors duration-500 ${
            !prefersReduced ? 'group-hover:text-ink-foreground/25' : ''
          }`}
        >
          {step.index}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl">{step.title}</h3>
        <p
          className={`text-sm font-light leading-relaxed text-muted-foreground transition-colors ${
            !prefersReduced ? 'group-hover:text-ink-foreground/75' : ''
          }`}
        >
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

export function InvestmentsPage({
  onOpenProperty,
  onNotify,
}: InvestmentsPageProps) {
  const prefersReduced = useReducedMotion();
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All Types');
  const [minPrice, setMinPrice] = useState('');
  const [minYield, setMinYield] = useState('');
  const [viewMode, setViewMode] = useState<'index' | 'grid'>('index');

  // Investor Registration Form
  const [invName, setInvName] = useState('');
  const [invEmail, setInvEmail] = useState('');
  const [budget, setBudget] = useState('£350,000 – £750,000');
  const [prefLocation, setPrefLocation] = useState('');
  const [prefType, setPrefType] = useState('Commercial');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [offMarketAlerts, setOffMarketAlerts] = useState(true);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredListings = useMemo(() => {
    const loc = locationQuery.trim().toLowerCase();
    const priceFloor = minPrice ? Number(minPrice) : 0;
    const yieldFloor = minYield ? Number(minYield) : 0;

    return INVESTMENT_LISTINGS.filter((item) => {
      if (selectedType !== 'All Types' && item.type !== selectedType) return false;
      if (
        loc &&
        !item.location.toLowerCase().includes(loc) &&
        !item.title.toLowerCase().includes(loc)
      ) {
        return false;
      }
      if (priceFloor > 0 && item.price < priceFloor) return false;
      if (yieldFloor > 0 && item.grossYield < yieldFloor) return false;
      return true;
    });
  }, [locationQuery, selectedType, minPrice, minYield]);

  const handleReset = () => {
    setLocationQuery('');
    setSelectedType('All Types');
    setMinPrice('');
    setMinYield('');
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!invName.trim() || !invEmail.trim() || !invEmail.includes('@')) {
      setFormError('Please provide your name and a valid email address.');
      return;
    }
    setFormError('');
    onNotify(
      `Investor brief registered for ${invName.trim()} (${budget}).${
        offMarketAlerts ? ' Enrolled in discreet off-market alerts.' : ''
      }`,
    );
    setSubmitted(true);
    setInvName('');
    setInvEmail('');
    setPrefLocation('');
    setExpectedReturn('');
  };

  return (
    <div className="bg-background text-foreground">
      {/* 1. FULL-HEIGHT PARALLAX HERO */}
      <HeroSection />

      {/* 2. SEARCH & FILTER BAR + DUAL INDEX / GRID LISTINGS */}
      <section className="border-b border-border bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="02">Interactive Index</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            <SplitWords text="Evidenced" />{' '}
            <SplitWords
              text="opportunities."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          {/* Search & Filter Controls */}
          <Reveal delay={0.1} className="no-print mt-10 border border-border bg-secondary p-6 sm:p-8">
            <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-2 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <Field label="Location">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      placeholder="Manchester, Salford, Lancashire..."
                      className={`${INPUT_CLS} pl-6`}
                    />
                  </div>
                </Field>
              </div>

              <div className="lg:col-span-3">
                <Field label="Property Type">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className={INPUT_CLS}
                  >
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="lg:col-span-2">
                <Field label="Min Price (£)">
                  <input
                    type="number"
                    min={0}
                    step={25000}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="e.g. 250000"
                    className={`${INPUT_CLS} font-mono tabular-nums`}
                  />
                </Field>
              </div>

              <div className="lg:col-span-2">
                <Field label="Min Yield (%)">
                  <input
                    type="number"
                    min={0}
                    max={20}
                    step={0.5}
                    value={minYield}
                    onChange={(e) => setMinYield(e.target.value)}
                    placeholder="e.g. 8.0"
                    className={`${INPUT_CLS} font-mono tabular-nums`}
                  />
                </Field>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap border border-border bg-background py-3 text-[11px] uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Results Count & View Mode Switcher (Index vs Grid) */}
          <div className="mt-10 mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              Showing {filteredListings.length} of {INVESTMENT_LISTINGS.length}{' '}
              evidenced opportunities
            </span>

            <div className="no-print relative inline-flex self-start border border-border bg-secondary p-1 sm:self-auto">
              {(
                [
                  ['index', 'Index View', List],
                  ['grid', 'Grid View', LayoutGrid],
                ] as const
              ).map(([mode, label, Icon]) => {
                const active = viewMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`relative z-10 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                      active
                        ? 'text-background'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="investments-view-tab"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                        className="absolute inset-0 -z-10 bg-foreground"
                      />
                    )}
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Listings Output */}
          {filteredListings.length === 0 ? (
            <div className="space-y-4 border border-border bg-secondary p-14 text-center">
              <p className="font-serif text-2xl">
                No current listings match those exact criteria.
              </p>
              <p className="mx-auto max-w-md text-sm font-light text-muted-foreground">
                Reset the filters above or register your acquisition brief below for
                discreet off-market introductions.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer bg-ink px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-ink-foreground transition-opacity hover:opacity-90"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'index' ? (
            <HoverPreviewIndex
              listings={filteredListings}
              onSelect={onOpenProperty}
            />
          ) : (
            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((item, idx) => (
                <Reveal key={item.id} delay={(idx % 3) * 0.08} className="h-full">
                  <article
                    onClick={() => onOpenProperty(item)}
                    className="group flex h-full cursor-pointer flex-col justify-between bg-background transition-colors hover:bg-secondary/40 avoid-break"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-secondary">
                        <ImageWithFallback
                          src={item.gallery[0].image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="space-y-3 p-7">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                          {item.type} · {item.location}
                        </p>
                        <h3 className="font-serif text-2xl leading-snug">
                          {item.title}
                        </h3>
                        <p className="line-clamp-2 text-xs font-light leading-relaxed text-muted-foreground">
                          {item.desc}
                        </p>
                        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4 font-mono text-xs">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                              Price
                            </p>
                            <p className="mt-1 font-medium tabular-nums">
                              {item.priceText}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                              Rent
                            </p>
                            <p className="mt-1 font-medium tabular-nums">
                              {item.rentText}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-border bg-secondary px-7 py-4 text-xs">
                      <span className="font-mono font-medium tabular-nums">
                        Gross {item.grossYield.toFixed(1)}% · Est. Net{' '}
                        {item.netYield.toFixed(1)}%
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        Dossier{' '}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <p className="mt-10 max-w-4xl text-xs font-light leading-relaxed text-muted-foreground">
            Investment considerations: returns are indicative, shown only where evidenced,
            and never guaranteed. Values and income can fall as well as rise. Prospective
            buyers should take independent legal, tax, and surveying advice.
          </p>
        </div>
      </section>

      {/* 4. SOURCING & OFF-MARKET 3-STEP PROCESS */}
      <section className="border-b border-border bg-secondary py-24 lg:py-32 avoid-break">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="03">Sourcing &amp; Off-Market Process</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            <SplitWords text="How we introduce" />{' '}
            <SplitWords
              text="acquisitions."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
            {SOURCING_STEPS.map((step, i) => (
              <SourcingStepCard key={step.index} step={step} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. INVESTOR REGISTRATION FORM */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-px border border-border bg-border lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col justify-between bg-ink p-8 text-ink-foreground sm:p-12">
            <div>
              <Eyebrow n="04" light>
                Investor Registration
              </Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="Tell us what you" />{' '}
                <SplitWords
                  text="are looking for."
                  className="italic text-ink-foreground/65"
                  delay={0.2}
                />
              </h2>
              <Reveal delay={0.14}>
                <p className="mt-6 text-sm font-light leading-relaxed text-ink-foreground/75">
                  We introduce suitable opportunities—including off-market stock—only
                  when evidenced and aligned with your brief.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 border-t border-ink-foreground/15 pt-6 text-xs font-light text-ink-foreground/55">
              Discreet Off-Market Alerts · Evidenced Yield Appraisals
            </div>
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
                  <h3 className="mt-6 font-serif text-4xl">Brief registered.</h3>
                  <p className="mt-3 max-w-md font-light leading-relaxed text-muted-foreground">
                    Your acquisition criteria have been logged. We will introduce
                    evidenced opportunities aligned with your brief.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 cursor-pointer border border-border px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    Submit Another Brief
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={prefersReduced ? undefined : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  onSubmit={handleRegister}
                  noValidate
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Acquisition Brief
                  </span>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
                    Register your investment criteria.
                  </h3>

                  <div className="mt-10 grid gap-8 sm:grid-cols-2">
                    <Field label="Name *">
                      <input
                        type="text"
                        required
                        value={invName}
                        onChange={(e) => setInvName(e.target.value)}
                        placeholder="Your full name"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Email *">
                      <input
                        type="email"
                        required
                        value={invEmail}
                        onChange={(e) => setInvEmail(e.target.value)}
                        placeholder="investor@domain.co.uk"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Budget Range">
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className={INPUT_CLS}
                      >
                        <option>£150,000 – £350,000</option>
                        <option>£350,000 – £750,000</option>
                        <option>£750,000 – £1,500,000</option>
                        <option>£1,500,000+</option>
                      </select>
                    </Field>
                    <Field label="Property Type">
                      <select
                        value={prefType}
                        onChange={(e) => setPrefType(e.target.value)}
                        className={INPUT_CLS}
                      >
                        <option>Commercial</option>
                        <option>Residential</option>
                        <option>High-Yield / HMO</option>
                        <option>Development / Conversion</option>
                        <option>Mixed Portfolio</option>
                      </select>
                    </Field>
                    <Field label="Preferred Location">
                      <input
                        type="text"
                        value={prefLocation}
                        onChange={(e) => setPrefLocation(e.target.value)}
                        placeholder="e.g. Greater Manchester / North West"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Expected Return (Indicative)">
                      <input
                        type="text"
                        value={expectedReturn}
                        onChange={(e) => setExpectedReturn(e.target.value)}
                        placeholder="e.g. 7.5% – 9.0% gross"
                        className={INPUT_CLS}
                      />
                    </Field>
                  </div>

                  <label className="mt-8 flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={offMarketAlerts}
                      onChange={(e) => setOffMarketAlerts(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-foreground"
                    />
                    <span className="text-xs font-light leading-relaxed text-muted-foreground">
                      Include me in discreet Off-Market Alerts &amp; pre-release
                      acquisition packs.
                    </span>
                  </label>

                  {formError && (
                    <p className="mt-6 border border-border bg-secondary px-4 py-3 text-xs text-foreground">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group relative mt-10 inline-flex cursor-pointer items-center gap-4 overflow-hidden bg-ink px-8 py-5 text-[11px] uppercase tracking-[0.3em] text-ink-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Register Interest</span>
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
