import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Printer,
  Upload,
  X,
} from 'lucide-react';
import type { EvidenceItem } from '../data/evidenceData';
import type { InvestmentListing } from '../data/abbasidData';
import { ZHA_EASE } from './ArchitecturalMotion';
import { ImageWithFallback } from './ImageWithFallback';

/* ==================== 1. UNIFIED ENQUIRY DRAWER ==================== */
interface EnquiryDrawerProps {
  open: boolean;
  initialSubject: string;
  onClose: () => void;
  onSuccess: (msg: string) => void;
}

export function EnquiryDrawer({
  open,
  initialSubject,
  onClose,
  onSuccess,
}: EnquiryDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject || 'Residential Property Management');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setSubject(initialSubject || 'General Property Consultation');
      setError('');
    }
  }, [open, initialSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Please provide your full name, a valid email address, and your enquiry message.');
      return;
    }
    setError('');
    onSuccess(`Enquiry received for ${subject}. Abbasid Property will respond directly.`);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Start an Enquiry"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#0A0A0A] h-full overflow-y-auto border-l border-neutral-200 flex flex-col justify-between p-8 sm:p-10"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-200">
                <div>
                  <p className="text-xs text-neutral-500 tracking-[0.12em]">Abbasid Property</p>
                  <h2 className="font-serif text-3xl text-[#0A0A0A] mt-1">Start an Enquiry</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-10 h-10 inline-flex items-center justify-center border border-neutral-200 hover:border-[#0A0A0A] transition-colors cursor-pointer"
                  aria-label="Close enquiry drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.co.uk"
                      className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 mb-2">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 (0) ..."
                      className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-2">
                    Division / Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your property, portfolio, or acquisition criteria..."
                    className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none resize-none"
                    required
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#0A0A0A] bg-neutral-100 border border-neutral-300 px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#0A0A0A] text-white text-sm font-medium tracking-[0.04em] hover:bg-neutral-800 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Send Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            <p className="text-xs text-neutral-500 pt-8 border-t border-neutral-200 mt-8 leading-relaxed">
              Your details are handled securely and never shared with third-party marketing agencies.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 2. PROPERTY DETAIL & YIELD MODAL ==================== */
interface PropertyModalProps {
  listing: InvestmentListing | null;
  onClose: () => void;
  onRequestPack: (listing: InvestmentListing, email: string) => void;
}

export function PropertyDetailModal({
  listing,
  onClose,
  onRequestPack,
}: PropertyModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [depositPct, setDepositPct] = useState(25);
  const [interestRate, setInterestRate] = useState(5.5);
  const [buyerEmail, setBuyerEmail] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setSlideIdx(0);
    setFormError('');
  }, [listing?.id]);

  const activeSlide = listing ? listing.gallery[slideIdx] || listing.gallery[0] : null;
  const loanAmount = listing ? Math.round(listing.price * (1 - depositPct / 100)) : 0;
  const monthlyInterest = Math.round((loanAmount * (interestRate / 100)) / 12);
  const monthlyRent = listing ? Math.round(listing.rentAnnual / 12) : 0;
  const monthlyGrossCashflow = monthlyRent - monthlyInterest;

  const handleRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!listing) return;
    if (!buyerEmail.trim() || !buyerEmail.includes('@')) {
      setFormError('Please enter a valid email address to receive the evidenced pack.');
      return;
    }
    setFormError('');
    onRequestPack(listing, buyerEmail);
    setBuyerEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {listing && activeSlide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={listing.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.36, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0A0A0A] w-full max-w-5xl max-h-[92vh] overflow-y-auto border border-neutral-200"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-neutral-200 sticky top-0 bg-white z-10">
              <div>
                <p className="text-xs text-neutral-500">
                  {listing.type} · {listing.location}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0A0A0A] mt-0.5">
                  {listing.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-neutral-200 hover:border-[#0A0A0A] cursor-pointer shrink-0"
                aria-label="Close property details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Multi-Slide Gallery & Description */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:border-r border-neutral-200 space-y-6">
                <div className="overflow-hidden bg-neutral-100 border border-neutral-200 aspect-[4/3] relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${listing.id}-${slideIdx}`}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: ZHA_EASE }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={activeSlide.image}
                        alt={activeSlide.caption}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
                  <div className="flex items-center gap-2">
                    {listing.gallery.map((slide, idx) => (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className={`px-3.5 py-1.5 text-xs font-mono cursor-pointer transition-colors whitespace-nowrap ${idx === slideIdx
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-neutral-100 text-neutral-600 hover:text-[#0A0A0A]'
                          }`}
                      >
                        {slide.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-neutral-500">{activeSlide.caption}</p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-neutral-700 leading-relaxed">{listing.desc}</p>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 mb-3">Key Features</p>
                    <ul className="space-y-2 text-sm text-neutral-800">
                      {listing.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="text-neutral-400 select-none">—</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right: Financials, Sensitivity Calculator & Pack Request */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F6F6F5] flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-neutral-500 tracking-[0.08em] mb-4">
                      Evidenced Financial Summary
                    </p>
                    <div className="grid grid-cols-2 gap-px bg-neutral-200 border border-neutral-200">
                      <div className="bg-white p-4">
                        <p className="text-xs text-neutral-500">Asking / Indicative Price</p>
                        <p className="font-mono text-base font-medium tabular-nums mt-1">
                          {listing.priceText}
                        </p>
                      </div>
                      <div className="bg-white p-4">
                        <p className="text-xs text-neutral-500">Verified Annual Rent</p>
                        <p className="font-mono text-sm font-medium tabular-nums mt-1">
                          {listing.rentText}
                        </p>
                      </div>
                      <div className="bg-white p-4">
                        <p className="text-xs text-neutral-500">Gross Yield (Indicative)</p>
                        <p className="font-mono text-lg font-medium tabular-nums mt-1">
                          {listing.grossYield.toFixed(1)}%
                        </p>
                      </div>
                      <div className="bg-white p-4">
                        <p className="text-xs text-neutral-500">Est. Net Yield</p>
                        <p className="font-mono text-lg font-medium tabular-nums mt-1">
                          {listing.netYield.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Mortgage & Cashflow Sensitivity Calculator */}
                  <div className="bg-white border border-neutral-200 p-5 space-y-4">
                    <p className="text-xs font-medium text-[#0A0A0A]">
                      Mortgage &amp; Net Cashflow Sensitivity
                    </p>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-neutral-600">Deposit (%)</span>
                          <span className="font-mono tabular-nums font-medium">{depositPct}%</span>
                        </div>
                        <input
                          type="range"
                          min={15}
                          max={60}
                          step={5}
                          value={depositPct}
                          onChange={(e) => setDepositPct(Number(e.target.value))}
                          className="w-full mono-slider"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-neutral-600">Interest Rate (%)</span>
                          <span className="font-mono tabular-nums font-medium">
                            {interestRate.toFixed(2)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={3.5}
                          max={8.5}
                          step={0.25}
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className="w-full mono-slider"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-neutral-200 text-center">
                      <div>
                        <p className="text-[11px] text-neutral-500">Est. Loan</p>
                        <p className="font-mono text-xs font-medium tabular-nums mt-0.5">
                          £{loanAmount.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-neutral-500">Interest / Mo</p>
                        <p className="font-mono text-xs font-medium tabular-nums mt-0.5">
                          £{monthlyInterest.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-neutral-500">Gross Cash / Mo</p>
                        <p className="font-mono text-xs font-semibold tabular-nums mt-0.5">
                          {monthlyGrossCashflow >= 0 ? '+' : '-'}£
                          {Math.abs(monthlyGrossCashflow).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Request Pack Form */}
                  <form onSubmit={handleRequest} className="space-y-3" noValidate>
                    <label className="block text-xs font-medium text-neutral-700">
                      Request Pack or Viewing
                    </label>
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="Enter your email for evidenced pack"
                      className="w-full px-4 py-3 border border-neutral-300 bg-white text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                      required
                    />
                    {formError && <p className="text-xs text-neutral-700">{formError}</p>}
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#0A0A0A] text-white text-xs font-medium tracking-[0.04em] hover:bg-neutral-800 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <span>Request Evidenced Pack</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>

                <p className="text-[11px] text-neutral-500 leading-relaxed border-t border-neutral-200 pt-4">
                  Returns are indicative, shown only where evidenced, and never guaranteed. Values
                  and income can fall as well as rise.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 3. CLIENT PORTAL PREVIEW MODAL ==================== */
interface ClientPortalModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadStatement: (label: string) => void;
}

export function ClientPortalModal({
  open,
  onClose,
  onDownloadStatement,
}: ClientPortalModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Abbasid Landlord Client Portal"
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0A0A0A] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-neutral-200"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-6 bg-[#0A0A0A] text-white">
              <div>
                <p className="text-xs text-neutral-400">
                  Phase 3 Architecture Preview · Read-Only Landlord Dashboard
                </p>
                <h2 className="font-serif text-3xl mt-1">Abbasid Landlord Client Portal</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-neutral-700 hover:border-white cursor-pointer"
                aria-label="Close Client Portal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
                <div className="bg-white p-5">
                  <p className="text-xs text-neutral-500">Active Units</p>
                  <p className="font-serif text-3xl tabular-nums mt-1">6</p>
                  <p className="text-xs text-neutral-600 mt-1">100% Occupied</p>
                </div>
                <div className="bg-white p-5">
                  <p className="text-xs text-neutral-500">Monthly Rent Roll</p>
                  <p className="font-serif text-3xl tabular-nums mt-1">£7,450</p>
                  <p className="text-xs text-neutral-600 mt-1">Cleared on time</p>
                </div>
                <div className="bg-white p-5">
                  <p className="text-xs text-neutral-500">Open Maintenance</p>
                  <p className="font-serif text-3xl tabular-nums mt-1">1</p>
                  <p className="text-xs text-neutral-600 mt-1">Contractor scheduled</p>
                </div>
                <div className="bg-white p-5">
                  <p className="text-xs text-neutral-500">Compliance Status</p>
                  <p className="font-serif text-3xl tabular-nums mt-1">5 / 6</p>
                  <p className="text-xs text-neutral-600 mt-1">1 Gas Cert due in 28d</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-[#0A0A0A] pb-3 border-b border-neutral-200">
                    Rent Collection &amp; Maintenance Log
                  </h3>
                  <div className="divide-y divide-neutral-200 border-b border-neutral-200">
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">Apt 4B, Salford Quays</p>
                        <p className="text-xs text-neutral-500">
                          Monthly rent received · Statement #2026-11
                        </p>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums whitespace-nowrap">
                        £1,250 · Cleared
                      </span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">Unit 2, High Street Parade</p>
                        <p className="text-xs text-neutral-500">
                          Quarterly commercial rent cleared
                        </p>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums whitespace-nowrap">
                        £3,100 · Cleared
                      </span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">14 Victoria Road — Boiler Service</p>
                        <p className="text-xs text-neutral-500">
                          Gas Safe engineer booked for 24 Nov
                        </p>
                      </div>
                      <span className="font-mono text-xs text-neutral-600 whitespace-nowrap">
                        In Progress
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-[#0A0A0A] pb-3 border-b border-neutral-200">
                    Compliance Tracker &amp; Downloads
                  </h3>
                  <div className="divide-y divide-neutral-200 border-b border-neutral-200">
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium">Gas Safety Certificate (CP12)</span>
                      <span className="text-xs font-mono text-[#0A0A0A] font-medium">
                        Renewal due in 28 days
                      </span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium">Electrical Safety (EICR)</span>
                      <span className="text-xs text-neutral-500">Valid until Aug 2028</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-sm font-medium">EPC Ratings (All Units)</span>
                      <span className="text-xs text-neutral-500">Band C or above · Valid</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onDownloadStatement('Monthly Landlord Statement (#2026-11)')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Monthly Statement
                    </button>
                    <button
                      type="button"
                      onClick={() => onDownloadStatement('Property Inspection Archive Bundle')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-300 text-[#0A0A0A] text-xs font-medium hover:border-[#0A0A0A] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Inspection Archive
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 4. EXPORT PDF DOSSIER MODAL ==================== */
interface ExportPdfModalProps {
  open: boolean;
  onClose: () => void;
  onPrintCurrent: () => void;
  onPrintFull: () => void;
}

export function ExportPdfModal({
  open,
  onClose,
  onPrintCurrent,
  onPrintFull,
}: ExportPdfModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Export PDF Dossier"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.32, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0A0A0A] w-full max-w-md border border-neutral-200 p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200">
              <div>
                <p className="text-xs text-neutral-500">PDF Dossier Export</p>
                <h2 className="font-serif text-2xl mt-1">Export Monochrome Dossier</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 inline-flex items-center justify-center border border-neutral-200 hover:border-[#0A0A0A] cursor-pointer"
                aria-label="Close export modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Choose whether to export only the page currently in view, or compile all 6 pages
              (Home, Residential, Commercial, Investments, Charter, and About &amp; Recognition
              Archive) with clean page breaks. Enable &ldquo;Background graphics&rdquo; in your
              browser print dialog.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={onPrintCurrent}
                className="w-full py-3.5 border border-[#0A0A0A] text-[#0A0A0A] text-xs font-medium tracking-[0.04em] hover:bg-neutral-100 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4" />
                Export Current Page as PDF
              </button>
              <button
                type="button"
                onClick={onPrintFull}
                className="w-full py-3.5 bg-[#0A0A0A] text-white text-xs font-medium tracking-[0.04em] hover:bg-neutral-800 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Export Complete 6-Page Website Dossier
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 5. DOCUMENT & PRESS LIGHTBOX MODAL ==================== */
export interface LightboxItem {
  id: string;
  kicker: string;
  title: string;
  meta: string;
  details: string;
  signatory?: string;
  customScan?: string | null;
  type: 'press' | 'document' | 'plate';
}

interface ArchivalLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
  onUploadScan: (id: string, dataUrl: string) => void;
}

export function ArchivalLightbox({
  item,
  onClose,
  onUploadScan,
}: ArchivalLightboxProps) {
  const handleFile = (file?: File) => {
    if (!file || !item) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadScan(item.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.34, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#0A0A0A] w-full max-w-3xl max-h-[92vh] overflow-y-auto border border-neutral-200"
          >
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-neutral-200">
              <div>
                <p className="text-xs text-neutral-500">{item.kicker}</p>
                <h2 className="font-serif text-2xl sm:text-3xl mt-1">{item.title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-neutral-200 hover:border-[#0A0A0A] cursor-pointer shrink-0"
                aria-label="Close archival viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {item.customScan ? (
                <div className="border border-neutral-200 bg-neutral-50 p-4">
                  <img
                    src={item.customScan}
                    alt={item.title}
                    className="w-full max-h-[460px] object-contain mx-auto grayscale"
                  />
                </div>
              ) : (
                <div className="border border-neutral-300 bg-[#F6F6F5] p-8 sm:p-12 space-y-6">
                  <div className="flex items-center justify-between border-b border-neutral-300 pb-4">
                    <span className="font-mono text-xs text-neutral-500">{item.meta}</span>
                    <Building2 className="w-4 h-4 text-neutral-400" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0A0A0A] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {item.details}
                  </p>
                  {item.signatory && (
                    <div className="pt-6 border-t border-neutral-300 flex items-center justify-between text-xs text-neutral-500">
                      <span>Signatory / Issuing Body</span>
                      <span className="font-medium text-[#0A0A0A]">{item.signatory}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-neutral-200">
                <p className="text-xs text-neutral-500 max-w-lg leading-relaxed">
                  Archival record verified by founder Waqar Ahmed Abbasi. Personal addresses and
                  identification numbers are redacted prior to public display.
                </p>
                <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#0A0A0A] text-xs font-medium cursor-pointer hover:bg-[#0A0A0A] hover:text-white transition-colors whitespace-nowrap shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Original Scan</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 6. EVIDENCE LIGHTBOX ==================== */
/**
 * EvidenceLightbox
 *
 * Full-featured archival viewer for evidence documents.
 * Features: dark overlay, 400ms fade+scale, zoom×2 click/tap, drag when zoomed,
 * pinch-to-zoom mobile, prev/next navigation, keyboard (Esc / ← →),
 * focus trap, scroll lock, prefers-reduced-motion, full-screen on mobile,
 * lazy image loading (image src only set when lightbox opens).
 */

export interface EvidenceLightboxState {
  items: EvidenceItem[];
  initialIndex: number;
}

interface EvidenceLightboxProps {
  state: EvidenceLightboxState | null;
  onClose: () => void;
  /** ref of the element that triggered open — focus returns there on close */
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function EvidenceLightbox({
  state,
  onClose,
  triggerRef,
}: EvidenceLightboxProps) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);
  const pinchStart = useRef<number | null>(null);
  const [pinchScale, setPinchScale] = useState(1);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sync index when state changes */
  useEffect(() => {
    if (state) {
      setIndex(state.initialIndex);
      setZoomed(false);
      setDragOffset({ x: 0, y: 0 });
      setPinchScale(1);
    }
  }, [state]);

  /* Scroll lock */
  useEffect(() => {
    if (state) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [state]);

  /* Focus: move into dialog on open, return on close */
  useEffect(() => {
    if (state) {
      requestAnimationFrame(() => closeRef.current?.focus());
    } else {
      triggerRef?.current?.focus();
    }
  }, [state, triggerRef]);

  const close = useCallback(() => {
    setZoomed(false);
    setDragOffset({ x: 0, y: 0 });
    setPinchScale(1);
    onClose();
  }, [onClose]);

  /* Keyboard handling */
  useEffect(() => {
    if (!state) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, state.items.length - 1));
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
      /* Basic focus trap: Tab/Shift+Tab */
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [state, close]);

  /* ── Drag (mouse) when zoomed ── */
  const onMouseDown = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!zoomed) return;
    e.preventDefault();
    dragStart.current = { mx: e.clientX, my: e.clientY, ox: dragOffset.x, oy: dragOffset.y };
    setIsDragging(true);
  };
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStart.current) return;
    setDragOffset({
      x: dragStart.current.ox + (e.clientX - dragStart.current.mx),
      y: dragStart.current.oy + (e.clientY - dragStart.current.my),
    });
  };
  const onMouseUp = () => {
    setIsDragging(false);
    dragStart.current = null;
  };

  /* ── Pinch-to-zoom (touch) ── */
  const onTouchStart = (e: React.TouchEvent<HTMLImageElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStart.current = Math.hypot(dx, dy);
    }
  };
  const onTouchMove = (e: React.TouchEvent<HTMLImageElement>) => {
    if (e.touches.length === 2 && pinchStart.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStart.current;
      setPinchScale(Math.min(Math.max(ratio, 0.5), 4));
    }
  };
  const onTouchEnd = () => {
    pinchStart.current = null;
    if (pinchScale < 1.1) {
      setPinchScale(1);
      setZoomed(false);
      setDragOffset({ x: 0, y: 0 });
    }
  };

  if (!state) return null;
  const items = state.items;
  const item = items[index];
  const scale = zoomed ? pinchScale * 2 : pinchScale;

  const imgTransform = `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${scale})`;

  return (
    <AnimatePresence>
      {state && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          onClick={close}
          className="no-print fixed inset-0 z-[60] flex items-center justify-center bg-black/88 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReduced ? 0 : 0.4, ease: ZHA_EASE }}
            onClick={(e) => e.stopPropagation()}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            className="relative flex flex-col bg-[#111] text-white w-full h-full sm:h-auto sm:max-w-[90vw] sm:max-h-[92vh] sm:overflow-hidden"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.08)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3 shrink-0">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/50 truncate">
                  {items.length > 1 ? `Document ${index + 1} of ${items.length}` : 'Archival Document'}
                </p>
                <p className="text-sm font-light text-white/90 truncate mt-0.5">{item.caption}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close archival viewer"
                className="shrink-0 w-8 h-8 inline-flex items-center justify-center border border-white/20 hover:border-white/60 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Image area */}
            <div
              className="relative flex-1 overflow-hidden flex items-center justify-center min-h-[55vh] sm:min-h-0"
              style={{ background: '#0a0a0a' }}
            >
              <img
                key={item.id}
                src={item.src}
                alt={item.alt}
                onClick={() => {
                  if (!zoomed) {
                    setZoomed(true);
                    setDragOffset({ x: 0, y: 0 });
                    setPinchScale(1);
                  } else {
                    setZoomed(false);
                    setDragOffset({ x: 0, y: 0 });
                    setPinchScale(1);
                  }
                }}
                onMouseDown={onMouseDown}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                style={{
                  transform: imgTransform,
                  transformOrigin: 'center center',
                  transition: isDragging ? 'none' : (prefersReduced ? 'none' : 'transform 0.3s ease'),
                  cursor: zoomed ? (isDragging ? 'grabbing' : 'zoom-out') : 'zoom-in',
                  maxWidth: '90vw',
                  maxHeight: '78vh',
                  objectFit: 'contain',
                  userSelect: 'none',
                  touchAction: 'none',
                  filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.6))',
                }}
              />
              {/* Zoom hint */}
              {!zoomed && (
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.2em] text-white/30 pointer-events-none select-none">
                  Click image to zoom · pinch on mobile
                </span>
              )}
            </div>

            {/* Footer: prev/next + caption */}
            <div className="shrink-0 flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3">
              <p className="text-[10px] text-white/40 leading-relaxed truncate max-w-xs">{item.alt}</p>
              {items.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => { setIndex((i) => Math.max(i - 1, 0)); setZoomed(false); setDragOffset({ x: 0, y: 0 }); setPinchScale(1); }}
                    disabled={index === 0}
                    aria-label="Previous document"
                    className="w-8 h-8 inline-flex items-center justify-center border border-white/20 hover:border-white/60 disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-white/40 tabular-nums">{index + 1}/{items.length}</span>
                  <button
                    type="button"
                    onClick={() => { setIndex((i) => Math.min(i + 1, items.length - 1)); setZoomed(false); setDragOffset({ x: 0, y: 0 }); setPinchScale(1); }}
                    disabled={index === items.length - 1}
                    aria-label="Next document"
                    className="w-8 h-8 inline-flex items-center justify-center border border-white/20 hover:border-white/60 disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==================== 7. ARCHIVE LINK INLINE COMPONENT ==================== */
/**
 * ArchiveLink
 *
 * Renders a small muted inline text link (↗ Inspect archive clipping / document).
 * On click, opens the EvidenceLightbox.
 * Matches the existing muted-text style of the page: 10px uppercase, tracking,
 * thin underline, ArrowUpRight icon.
 */
interface ArchiveLinkProps {
  items: EvidenceItem[];
  label?: string;
  /** 'press' renders "Inspect archive clipping", 'doc' renders "Inspect document" */
  kind?: 'press' | 'doc';
  /** Pass true when the link sits on a dark/ink background */
  light?: boolean;
  /** Optional starting index when items has multiple documents */
  initialIndex?: number;
  onOpen: (s: EvidenceLightboxState, trigger?: HTMLElement | null) => void;
}

export function ArchiveLink({
  items,
  label,
  kind = 'doc',
  light = false,
  initialIndex = 0,
  onOpen,
}: ArchiveLinkProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const defaultLabel = kind === 'press' ? 'Inspect archive clipping' : 'Inspect document';
  const colourClass = light
    ? 'text-ink-foreground/50 decoration-ink-foreground/25 hover:text-ink-foreground hover:decoration-ink-foreground/60'
    : 'text-muted-foreground decoration-muted-foreground/40 hover:text-foreground hover:decoration-foreground/60';
  return (
    <button
      ref={triggerRef}
      type="button"
      onClick={() => onOpen({ items, initialIndex }, triggerRef.current)}
      className={`inline-flex items-center gap-1 mt-1.5 text-[10px] uppercase tracking-[0.2em] underline underline-offset-2 transition-colors cursor-pointer ${colourClass}`}
      aria-label={label ?? defaultLabel}
    >
      <ArrowUpRight className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
      <span>{label ?? defaultLabel}</span>
    </button>
  );
}

/* ==================== 6. TOAST NOTIFICATION ==================== */
interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastNotification({ message, onDismiss }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: ZHA_EASE }}
          className="no-print fixed bottom-6 right-6 z-50 bg-[#0A0A0A] text-white border border-neutral-700 px-5 py-4 max-w-md flex items-center gap-3 shadow-xl"
          role="status"
        >
          <Check className="w-4 h-4 text-white shrink-0" />
          <span className="text-xs sm:text-sm leading-snug">{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            className="ml-2 text-neutral-400 hover:text-white cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
