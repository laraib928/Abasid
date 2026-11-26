import { useMemo, useState, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Camera, FileText, Upload } from 'lucide-react';
import {
  FOUNDER_ABOUT_STATS,
  FOUNDER_AFFILIATIONS,
  OFFICIAL_DOCUMENTS,
  PRESS_CLIPPINGS,
  PUBLIC_LIFE_ARCHIVAL_RECORDS,
} from '../data/abbasidData';
import type { LightboxItem } from '../components/Modals';
import {
  ArchiveLink,
  EvidenceLightbox,
  type EvidenceLightboxState,
} from '../components/Modals';
import {
  AFA_EVIDENCE,
  BBC_BROADCASTER_EVIDENCE,
  BBC_CIN_EVIDENCE,
  BBC_EVERYMAN_EVIDENCE,
  BBC_TRAINING_EVIDENCE,
  CANADA_YOUTH_EVIDENCE,
  DEFAULT_ARCHIVAL_SCANS,
  FOTE_EVIDENCE,
  GRANADA_EVIDENCE,
  HELP_AGED_EVIDENCE,
  PRESS_FLAT_EVIDENCE,
  SALFORD_ADVERTISER_EVIDENCE,
  SALFORD_DEGREE_EVIDENCE,
  ST_GEORGES_EVIDENCE,
  UEL_MBA_EVIDENCE,
  VOLUNTEER_EVIDENCE,
} from '../data/evidenceData';

interface AboutPageProps {
  founderPhoto: string;
  onUpdateFounderPhoto: (dataUrl: string) => void;
  customScans: Record<string, string>;
  onUploadScan: (id: string, dataUrl: string) => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onNotify: (msg: string) => void;
}

type DocFilter = 'all' | 'academic' | 'broadcast' | 'charity';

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
      className={`flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] ${light ? 'text-ink-foreground/60' : 'text-muted-foreground'
        }`}
    >
      <span className="font-serif text-base italic tracking-normal">{n}</span>
      {prefersReduced ? (
        <span
          className={`h-px w-12 ${light ? 'bg-ink-foreground/40' : 'bg-foreground/30'
            }`}
        />
      ) : (
        <motion.span
          className={`h-px w-12 origin-left ${light ? 'bg-ink-foreground/40' : 'bg-foreground/30'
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

export function AboutPage({
  founderPhoto,
  onUpdateFounderPhoto,
  customScans,
  onUploadScan,
  onOpenLightbox,
  onNotify,
}: AboutPageProps) {
  const prefersReduced = useReducedMotion();
  const [docFilter, setDocFilter] = useState<DocFilter>('all');
  const [evidenceLightbox, setEvidenceLightbox] = useState<EvidenceLightboxState | null>(null);
  const evidenceTriggerRef = useRef<HTMLElement | null>(null);

  const handlePhotoUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateFounderPhoto(reader.result);
        onNotify('Founder portrait updated across Home and About pages.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePlateUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadScan('public-life-plate', reader.result);
        onNotify('Uploaded original scan for Public Life archival plate.');
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredDocs = useMemo(
    () =>
      docFilter === 'all'
        ? OFFICIAL_DOCUMENTS
        : OFFICIAL_DOCUMENTS.filter((d) => d.category === docFilter),
    [docFilter],
  );

  const pressLightboxItems = useMemo(
    () =>
      PRESS_CLIPPINGS.map((c) => ({
        id: c.id,
        src: customScans[c.id] ?? DEFAULT_ARCHIVAL_SCANS[c.id] ?? '',
        alt: c.title,
        caption: `${c.publication} — ${c.date}`,
      })).filter((i) => i.src),
    [customScans],
  );

  /** Open the evidence lightbox, capturing the trigger element for focus return */
  const openEvidence = (
    state: EvidenceLightboxState,
    trigger?: HTMLElement | null,
  ) => {
    if (trigger) evidenceTriggerRef.current = trigger;
    setEvidenceLightbox(state);
  };

  return (
    <div className="bg-background text-foreground">
      <EvidenceLightbox
        state={evidenceLightbox}
        onClose={() => setEvidenceLightbox(null)}
        triggerRef={evidenceTriggerRef as React.RefObject<HTMLElement | null>}
      />
      {/* 1. FOUNDER MONOGRAPH HERO */}
      <section className="border-b border-ink-foreground/10 bg-ink pt-28 pb-20 text-ink-foreground lg:pt-32 lg:pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          {/* Left: Framed Portrait */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative overflow-hidden border border-ink-foreground/15 bg-ink">
              <motion.img
                src={founderPhoto}
                alt="Waqar Ahmed Abbasi — Founder and Principal of Abbasid Property"
                initial={
                  prefersReduced ? false : { clipPath: 'inset(100% 0 0 0)' }
                }
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1.4, ease: EASE }}
                className="aspect-[4/5] max-h-[560px] w-full object-cover object-top"
              />
              <label className="no-print absolute right-4 top-4 inline-flex cursor-pointer items-center gap-2 border border-ink-foreground/25 bg-ink/85 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-ink-foreground backdrop-blur-sm transition-colors hover:bg-ink-foreground hover:text-ink">
                <Camera className="h-3.5 w-3.5" />
                <span>Replace Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
                />
              </label>
            </div>
            <Reveal
              delay={0.14}
              className="flex items-baseline justify-between border-b border-ink-foreground/15 pt-5 pb-4"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-ink-foreground/55">
                  Founder &amp; Principal
                </p>
                <p className="mt-1 font-serif text-2xl">Waqar Ahmed Abbasi</p>
              </div>
              <span className="font-mono text-xs text-ink-foreground/55">
                BA (Hons) · MBA
              </span>
            </Reveal>
          </div>

          {/* Right: Bio & Institutional Affiliations */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-7">
            <div className="space-y-6">
              <Eyebrow n="01" light>
                About The Founder
              </Eyebrow>
              <h1 className="font-serif text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
                <SplitWords text="Waqar Ahmed Abbasi" delay={0.25} />
              </h1>
              <Reveal delay={0.2}>
                <div className="max-w-2xl space-y-1">
                  <p className="text-base font-light leading-relaxed text-ink-foreground/75 sm:text-lg">
                    Property owner and manager. Broadcaster with the BBC. Graduate of the
                    University of Salford (BA Hons) and the University of East London (MBA).
                    Community leader, board member, volunteer and fundraiser.
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                    <ArchiveLink
                      items={BBC_BROADCASTER_EVIDENCE}
                      kind="press"
                      label="Inspect BBC credentials"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={SALFORD_DEGREE_EVIDENCE}
                      kind="doc"
                      label="Inspect BA (Hons) degree"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={UEL_MBA_EVIDENCE}
                      kind="doc"
                      label="Inspect MBA degree"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal
              delay={0.25}
              className="space-y-4 border-t border-ink-foreground/15 pt-8"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-ink-foreground/55">
                Public, Broadcast &amp; Institutional Affiliations
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm font-light text-ink-foreground/80 sm:grid-cols-2">
                {FOUNDER_AFFILIATIONS.map((aff, i) => (
                  <div
                    key={aff}
                    className="flex items-baseline gap-3 border-b border-ink-foreground/10 py-2"
                  >
                    <span className="font-mono text-[11px] text-ink-foreground/45">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{aff}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS STRIP */}
      <section className="border-b border-border bg-secondary py-16 avoid-break">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDER_ABOUT_STATS.map((stat, i) => (
              <Reveal key={stat.value} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col justify-between space-y-3 bg-background p-8">
                  <p className="font-serif text-4xl tabular-nums">{stat.value}</p>
                  <p className="text-xs font-light leading-relaxed text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR STORY & NATIONAL PRESS CLIPPINGS */}
      <section className="border-b border-border bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <Eyebrow n="02">Our Story &amp; National Press</Eyebrow>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="It began with a flat" />{' '}
                <SplitWords
                  text="bought for £140."
                  className="italic text-muted-foreground"
                  delay={0.15}
                />
              </h2>
            </div>
            <Reveal delay={0.14} className="flex flex-col justify-center lg:col-span-7">
              <p className="text-base font-light leading-relaxed text-muted-foreground">
                As a graduate with no job in 1998, Waqar travelled to a property auction
                and bought a one-bedroom flat in Salford for just £140. National
                newspapers reported it as the cheapest flat in the country. That purchase
                became a lasting practical interest in property. Today Abbasid brings that
                lived experience to residential management, commercial management, and
                evidenced acquisitions—with the same commitment to fairness and community
                that has shaped his public life. The story ran in national and local
                newspapers in February 1998, including coverage of Waqar&apos;s work with
                young people in Salford.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                <ArchiveLink
                  items={PRESS_FLAT_EVIDENCE}
                  kind="press"
                  label="Inspect national press clippings (1998)"
                  initialIndex={0}
                  onOpen={(s, el) => openEvidence(s, el)}
                />
                <ArchiveLink
                  items={PRESS_FLAT_EVIDENCE}
                  kind="press"
                  label="News of the World (22 Feb 1998)"
                  initialIndex={1}
                  onOpen={(s, el) => openEvidence(s, el)}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. MUSEUM-FRAMED ARCHIVAL PLATE: A CAREER ACROSS PUBLIC LIFE */}
      <section className="border-b border-ink-foreground/10 bg-ink py-24 text-ink-foreground lg:py-32 avoid-break">
        <div className="mx-auto max-w-7xl space-y-12 px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-4">
              <Eyebrow n="03" light>
                Archival Plate · Public Service &amp; Governance
              </Eyebrow>
              <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="A career across" />{' '}
                <SplitWords
                  text="public life."
                  className="italic text-ink-foreground/65"
                  delay={0.15}
                />
              </h2>
              <Reveal delay={0.14}>
                <div className="space-y-1">
                  <p className="text-sm font-light leading-relaxed text-ink-foreground/70">
                    BBC, The Prince&rsquo;s Trust, Help the Aged, Leeds Metropolitan
                    University, Salford College, Blackburn with Darwen, Census 2001 and more.
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
                    <ArchiveLink
                      items={BBC_TRAINING_EVIDENCE}
                      kind="doc"
                      label="Inspect BBC training certificates"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={AFA_EVIDENCE}
                      kind="press"
                      label="Inspect AFA nomination"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={GRANADA_EVIDENCE}
                      kind="doc"
                      label="Inspect Granada TV award"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={BBC_EVERYMAN_EVIDENCE}
                      kind="press"
                      label="Inspect BBC Everyman commission"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={BBC_CIN_EVIDENCE}
                      kind="doc"
                      label="Inspect BBC Children in Need letter"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={FOTE_EVIDENCE}
                      kind="doc"
                      label="Inspect Friends of the Earth board record"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={ST_GEORGES_EVIDENCE}
                      kind="doc"
                      label="Inspect St George's House appointment"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={CANADA_YOUTH_EVIDENCE}
                      kind="doc"
                      label="Inspect Canada World Youth certificates"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={VOLUNTEER_EVIDENCE}
                      kind="doc"
                      label="Inspect volunteering recognition"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                    <ArchiveLink
                      items={HELP_AGED_EVIDENCE}
                      kind="doc"
                      label="Inspect Help the Aged certificate"
                      light={true}
                      onOpen={(s) => setEvidenceLightbox(s)}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="no-print flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    id: 'public-life-plate',
                    kicker: 'Archival Plate · Public Service & Governance',
                    title: 'A career across public life',
                    meta: 'Institutional & Civic Record Index · 1989–2018',
                    details:
                      'Consolidated institutional record spanning BBC Radio & Television, Friends of the Earth Ltd Board, BBC Children in Need North West Committee, St George’s House Windsor Castle, The Prince’s Trust, Salford College Governorship, Census 2001 District Management, Help the Aged, and NUJ membership.',
                    signatory: 'Verified Archival Record · Waqar Ahmed Abbasi',
                    customScan: customScans['public-life-plate'] || null,
                    type: 'plate',
                  })
                }
                className="cursor-pointer whitespace-nowrap bg-ink-foreground px-6 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ink transition-opacity hover:opacity-90"
              >
                Inspect Plate Full-Size
              </button>
              <label className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border border-ink-foreground/25 px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ink-foreground transition-colors hover:border-ink-foreground">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Original Scan</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handlePlateUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          {customScans['public-life-plate'] ? (
            <div className="border border-ink-foreground/15 bg-ink p-6">
              <img
                src={customScans['public-life-plate']}
                alt="Uploaded public life archival plate"
                className="mx-auto max-h-[540px] w-full object-contain grayscale"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-px border border-ink-foreground/15 bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
              {PUBLIC_LIFE_ARCHIVAL_RECORDS.map((rec, i) => (
                <Reveal key={rec.institution} delay={(i % 4) * 0.06} className="h-full">
                  <div className="h-full space-y-2.5 bg-ink p-7 transition-colors hover:bg-ink-foreground/[0.04]">
                    <p className="font-mono text-[11px] text-ink-foreground/45">
                      {rec.period}
                    </p>
                    <h3 className="font-serif text-xl">{rec.institution}</h3>
                    <p className="text-xs font-light leading-relaxed text-ink-foreground/65">
                      {rec.role}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. CREDENTIALS & RECOGNITION VISUAL GALLERY (6 ARCHIVAL DOCUMENTS) */}
      <section className="border-b border-border bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <Eyebrow n="04">Documents · Credentials &amp; Recognition</Eyebrow>
              <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
                <SplitWords text="Credentials and" />{' '}
                <SplitWords
                  text="recognition."
                  className="italic text-muted-foreground"
                  delay={0.15}
                />
              </h2>
              <Reveal delay={0.14}>
                <p className="text-sm font-light text-muted-foreground">
                  Click any document to inspect full-size in the archival viewer, or
                  upload an original scan before exporting to PDF.
                </p>
              </Reveal>
            </div>

            {/* Category Filter Controls with Sliding Highlight */}
            <div className="no-print inline-flex flex-wrap self-start border border-border bg-secondary p-1 lg:self-auto">
              {(
                [
                  ['all', 'All Documents (6)'],
                  ['academic', 'Academic Degrees'],
                  ['broadcast', 'Broadcast & Media'],
                  ['charity', 'Charity & Awards'],
                ] as [DocFilter, string][]
              ).map(([id, label]) => {
                const active = docFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setDocFilter(id)}
                    className={`relative z-10 cursor-pointer whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${active
                      ? 'text-background'
                      : 'text-muted-foreground hover:text-foreground'
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-doc-tab"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                        className="absolute inset-0 -z-10 bg-foreground"
                      />
                    )}
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc, docIdx) => {
              const scan = customScans[doc.id] ?? DEFAULT_ARCHIVAL_SCANS[doc.id];
              return (
                <motion.article
                  key={doc.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={() => {
                    if (scan) {
                      setEvidenceLightbox({
                        items: filteredDocs.map((d) => ({
                          id: d.id,
                          src: customScans[d.id] ?? DEFAULT_ARCHIVAL_SCANS[d.id] ?? '',
                          alt: d.title,
                          caption: `${d.issuer} — ${d.date}`,
                        })).filter((i) => i.src),
                        initialIndex: docIdx,
                      });
                    } else {
                      onOpenLightbox({
                        id: doc.id,
                        kicker: `${doc.badge} · ${doc.date}`,
                        title: doc.title,
                        meta: `${doc.issuer} — ${doc.date}`,
                        details: doc.details,
                        signatory: doc.signatory,
                        customScan: null,
                        type: 'document',
                      });
                    }
                  }}
                  className="group flex cursor-pointer flex-col justify-between bg-background transition-colors hover:bg-secondary/40 avoid-break"
                >
                  <div className="space-y-5 p-7">
                    {scan ? (
                      <div className="aspect-[4/3] overflow-hidden border border-border bg-secondary">
                        <img
                          src={scan}
                          alt={doc.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top grayscale transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="space-y-4 border border-border bg-secondary p-6">
                        <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                          <span>{doc.date}</span>
                          <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          {doc.issuer}
                        </p>
                        <h3 className="font-serif text-2xl leading-snug">
                          {doc.title}
                        </h3>
                        <p className="border-t border-border pt-3 text-xs font-light leading-relaxed text-muted-foreground">
                          {doc.summary}
                        </p>
                      </div>
                    )}
                    <p className="text-xs font-light text-muted-foreground">
                      {doc.badge} · {doc.caption}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border px-7 py-4 text-[11px] uppercase tracking-[0.2em]">
                    <span>Inspect Archival Document</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="mt-8 text-xs font-light text-muted-foreground">
            Images supplied by the founder. Personal addresses and identification numbers
            have been left out prior to public display.
          </p>
        </div>
      </section>
    </div>
  );
}
