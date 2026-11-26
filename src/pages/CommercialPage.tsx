import {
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
import { ArrowRight, Plus, X } from 'lucide-react';
import {
  ASSETS,
  COMMERCIAL_CASE_STUDIES,
  COMMERCIAL_DISCIPLINES,
  INITIAL_COMMERCIAL_SECTORS,
  type CommercialSector,
} from '../data/abbasidData';

interface CommercialPageProps {
  onNotify: (msg: string) => void;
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

function HeroSection({ onScrollToForm }: { onScrollToForm: () => void }) {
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
          src={ASSETS.commercialEstate}
          alt="Monochrome British commercial limestone parade and office facade"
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
          Commercial Property Management
        </Eyebrow>
        <h1 className="mt-8 max-w-5xl font-serif text-5xl leading-[0.96] sm:text-7xl lg:text-8xl">
          <SplitWords text="Quiet competence" delay={0.35} />
          <br />
          <SplitWords
            text="for commercial owners."
            className="italic text-ink-foreground/70"
            delay={0.55}
          />
        </h1>
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="space-y-8">
            <Reveal delay={0.75}>
              <p className="max-w-xl text-base font-light leading-relaxed text-ink-foreground/75">
                Grounded, practical experience managing commercial assets for private owners
                and investors—focused on lease integrity, clear contractual boundaries, and
                reliable upkeep.
              </p>
            </Reveal>
            <Reveal delay={0.88}>
              <button
                type="button"
                onClick={onScrollToForm}
                className="group inline-flex cursor-pointer items-center gap-4 border border-ink-foreground/35 px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-ink-foreground transition-colors hover:bg-ink-foreground hover:text-ink"
              >
                <span>Discuss Your Property</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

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

function DisciplineCard({
  item,
  i,
}: {
  item: (typeof COMMERCIAL_DISCIPLINES)[number];
  i: number;
}) {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: EASE, delay: (i % 2) * 0.1 }}
      onHoverStart={() => !prefersReduced && setOpen(true)}
      onHoverEnd={() => !prefersReduced && setOpen(false)}
      className="group relative overflow-hidden bg-background p-8 md:p-10 avoid-break"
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
        className={`relative flex gap-6 transition-colors duration-500 ${
          !prefersReduced ? 'group-hover:text-ink-foreground' : ''
        }`}
      >
        <span
          className={`shrink-0 pt-1 font-serif text-3xl leading-none text-foreground/20 transition-colors duration-500 ${
            !prefersReduced ? 'group-hover:text-ink-foreground/30' : ''
          }`}
        >
          {item.index}
        </span>
        <div className="space-y-2.5">
          <h3 className="font-serif text-2xl sm:text-3xl">{item.title}</h3>
          <p
            className={`text-sm font-light leading-relaxed text-muted-foreground transition-colors ${
              !prefersReduced ? 'group-hover:text-ink-foreground/75' : ''
            }`}
          >
            {item.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function CommercialPage({ onNotify }: CommercialPageProps) {
  const prefersReduced = useReducedMotion();
  const [sectors, setSectors] = useState<CommercialSector[]>(
    INITIAL_COMMERCIAL_SECTORS,
  );
  const [activeSectorName, setActiveSectorName] = useState('Retail');
  const [addingSector, setAddingSector] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSummary, setNewSummary] = useState('');

  // Commercial Owner Enquiry Form
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [assetCategory, setAssetCategory] = useState('Retail');
  const [location, setLocation] = useState('');
  const [portfolioSize, setPortfolioSize] = useState('');
  const [requirements, setRequirements] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef<HTMLElement>(null);

  const activeSector =
    sectors.find((s) => s.name === activeSectorName) || sectors[0];

  const handleAddSector = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created: CommercialSector = {
      name: newName.trim(),
      summary:
        newSummary.trim() ||
        'Bespoke commercial asset oversight, lease diary tracking, and contractor coordination.',
      points: [
        'Written management schedule tailored to lease obligations',
        'Structured rent collection & quarterly owner reporting',
        'Compliance coordination and planned maintenance oversight',
      ],
    };
    setSectors((prev) => [...prev, created]);
    setActiveSectorName(created.name);
    setNewName('');
    setNewSummary('');
    setAddingSector(false);
    onNotify(`Added "${created.name}" sector to Commercial Property Categories.`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!ownerName.trim() || !ownerEmail.trim() || !ownerEmail.includes('@')) {
      setFormError('Please provide your name and a valid email address.');
      return;
    }
    setFormError('');
    onNotify(
      `Commercial management enquiry submitted for ${assetCategory} asset. Abbasid Property will respond with a draft management schedule.`,
    );
    setSubmitted(true);
    setOwnerName('');
    setOwnerEmail('');
    setLocation('');
    setPortfolioSize('');
    setRequirements('');
  };

  return (
    <div className="bg-background text-foreground">
      {/* 1. FULL-HEIGHT PARALLAX HERO */}
      <HeroSection
        onScrollToForm={() =>
          formRef.current?.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
          })
        }
      />

      {/* 2. TEN CORE COMMERCIAL DISCIPLINES */}
      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="02">Scope of Mandate</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
            <SplitWords text="Ten core" />{' '}
            <SplitWords
              text="commercial disciplines."
              className="italic text-muted-foreground"
              delay={0.15}
            />
          </h2>

          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-2 lg:mt-6">
            {COMMERCIAL_DISCIPLINES.map((item, i) => (
              <DisciplineCard key={item.index} item={item} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPANDABLE COMMERCIAL PROPERTY CATEGORIES WITH SLIDING HIGHLIGHT */}
      <section className="bg-secondary py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow n="03">Property Categories</Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                <SplitWords text="Expandable" />{' '}
                <SplitWords
                  text="by design."
                  className="italic text-muted-foreground"
                  delay={0.15}
                />
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setAddingSector((prev) => !prev)}
              className="no-print inline-flex cursor-pointer items-center gap-2 self-start border border-border bg-background px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:bg-foreground hover:text-background sm:self-auto"
            >
              {addingSector ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              <span>{addingSector ? 'Cancel' : 'Add Category'}</span>
            </button>
          </div>

          <AnimatePresence>
            {addingSector && (
              <motion.form
                initial={prefersReduced ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
                onSubmit={handleAddSector}
                className="mt-10 grid grid-cols-1 items-end gap-6 border border-border bg-background p-8 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <Field label="Sector Name *">
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Healthcare / Logistics"
                      className={INPUT_CLS}
                      required
                    />
                  </Field>
                </div>
                <div className="md:col-span-6">
                  <Field label="Sector Summary">
                    <input
                      type="text"
                      value={newSummary}
                      onChange={(e) => setNewSummary(e.target.value)}
                      placeholder="Primary lease and asset scope"
                      className={INPUT_CLS}
                    />
                  </Field>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full cursor-pointer bg-ink py-3.5 text-[11px] uppercase tracking-[0.22em] text-ink-foreground transition-opacity hover:opacity-90"
                  >
                    Add Sector
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Sector Tabs with Shared-Layout Sliding Highlight */}
          <div className="mt-12 inline-flex flex-wrap border border-border bg-background p-1">
            {sectors.map((sector) => {
              const isSelected = sector.name === activeSector.name;
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() => setActiveSectorName(sector.name)}
                  className={`relative z-10 cursor-pointer whitespace-nowrap px-5 py-3 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    isSelected
                      ? 'text-background'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="commercial-sector-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      className="absolute inset-0 -z-10 bg-foreground"
                    />
                  )}
                  {sector.name}
                </button>
              );
            })}
          </div>

          {/* Active Sector Dossier */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.name}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-6 grid grid-cols-1 gap-8 border border-border bg-background p-8 sm:p-12 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Selected Commercial Sector
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl">
                  {activeSector.name}
                </h3>
                <p className="text-sm font-light leading-relaxed text-muted-foreground">
                  {activeSector.summary}
                </p>
              </div>
              <div className="space-y-4 lg:col-span-7 lg:border-l lg:border-border lg:pl-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Typical Management Focus
                </p>
                <ul className="space-y-3.5 text-sm font-light">
                  {activeSector.points.map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.4, ease: EASE }}
                      className="flex items-start gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0"
                    >
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-foreground/40" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. VERIFIED COMMERCIAL CASE STUDIES */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Eyebrow n="04">Case Studies</Eyebrow>
          <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-7xl">
            <SplitWords text="Experience you" />{' '}
            <SplitWords
              text="can verify."
              className="italic text-muted-foreground"
              delay={0.2}
            />
          </h2>

          <div className="mt-16 grid gap-px border border-border bg-border lg:grid-cols-3">
            {COMMERCIAL_CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.slot} delay={idx * 0.1} className="h-full">
                <article className="group flex h-full flex-col justify-between bg-background avoid-break">
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-secondary">
                      <motion.img
                        src={cs.image}
                        alt={cs.title}
                        initial={
                          prefersReduced
                            ? false
                            : { clipPath: 'inset(100% 0 0 0)' }
                        }
                        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.1,
                          delay: idx * 0.08,
                          ease: EASE,
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="space-y-4 p-8">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        {cs.sector}
                      </p>
                      <h3 className="font-serif text-2xl leading-snug sm:text-3xl">
                        {cs.title}
                      </h3>
                      <div className="space-y-3 text-sm font-light leading-relaxed text-muted-foreground">
                        <p>
                          <strong className="font-medium text-foreground">
                            Scope:
                          </strong>{' '}
                          {cs.scope}
                        </p>
                        <p>
                          <strong className="font-medium text-foreground">
                            Outcome:
                          </strong>{' '}
                          {cs.outcome}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-border px-8 py-4 font-mono text-[11px] text-muted-foreground">
                    Verified Mandate · {cs.slot}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTRACTUAL CLARITY & COMMERCIAL OWNER ENQUIRY FORM */}
      <section
        ref={formRef}
        id="commercial-enquiry"
        className="bg-background py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-px border border-border bg-border lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col justify-between bg-ink p-8 text-ink-foreground sm:p-12">
            <div>
              <Eyebrow n="05" light>
                Contractual &amp; Regulatory Clarity
              </Eyebrow>
              <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="Defined by contract," />{' '}
                <SplitWords
                  text="never assumed."
                  className="italic text-ink-foreground/65"
                  delay={0.2}
                />
              </h2>
              <Reveal delay={0.14}>
                <p className="mt-6 text-sm font-light leading-relaxed text-ink-foreground/75">
                  Commercial leases vary widely between Full Repairing and Insuring
                  (FRI), Internal Repairing, and inclusive terms. Before onboarding any
                  commercial asset, we establish a written management schedule defining
                  exact responsibilities for insurance, statutory compliance, service
                  charges, and dilapidations.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 space-y-2 border-t border-ink-foreground/15 pt-6 text-xs font-light text-ink-foreground/55">
              <p>FRI · Internal Repairing · Inclusive Schedules</p>
              <p>Quarterly &amp; Annual Owner Accounting</p>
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
                  <h3 className="mt-6 font-serif text-4xl">Thank you.</h3>
                  <p className="mt-3 max-w-md font-light leading-relaxed text-muted-foreground">
                    Your commercial enquiry has been received. We will respond with a
                    draft written management schedule within one working day.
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
                    Commercial Owner Enquiry
                  </span>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">
                    Tell us about your commercial asset.
                  </h2>

                  <div className="mt-10 grid gap-8 sm:grid-cols-2">
                    <Field label="Name *">
                      <input
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Your full name"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Email *">
                      <input
                        type="email"
                        required
                        value={ownerEmail}
                        onChange={(e) => setOwnerEmail(e.target.value)}
                        placeholder="name@company.co.uk"
                        className={INPUT_CLS}
                      />
                    </Field>
                  </div>

                  <div className="mt-8 grid gap-8 sm:grid-cols-3">
                    <Field label="Asset Category">
                      <select
                        value={assetCategory}
                        onChange={(e) => setAssetCategory(e.target.value)}
                        className={INPUT_CLS}
                      >
                        {sectors.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Location">
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Greater Manchester"
                        className={INPUT_CLS}
                      />
                    </Field>
                    <Field label="Portfolio Units / Value">
                      <input
                        type="text"
                        value={portfolioSize}
                        onChange={(e) => setPortfolioSize(e.target.value)}
                        placeholder="e.g. 4 units / £650k"
                        className={INPUT_CLS}
                      />
                    </Field>
                  </div>

                  <div className="mt-8">
                    <Field label="Management Requirements">
                      <textarea
                        rows={4}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder="Outline lease structure (FRI / IRI), rent collection needs, service charges, or vacant unit inspections..."
                        className={`${INPUT_CLS} resize-none`}
                      />
                    </Field>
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
                    <span>Submit Commercial Enquiry</span>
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
