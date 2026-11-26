import { ArrowUpRight, FileDown, Lock } from 'lucide-react';
import { ASSETS, type PageId } from '../data/abbasidData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (subject?: string) => void;
  onOpenPortal: () => void;
  onOpenExport: () => void;
}

export function Footer({
  onNavigate,
  onOpenEnquiry,
  onOpenPortal,
  onOpenExport,
}: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-neutral-800">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-neutral-800">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
                aria-label="Abbasid Property Home"
              >
                <img
                  src={ASSETS.brandLogo}
                  alt="Abbasid Property"
                  referrerPolicy="no-referrer"
                  className="h-20 sm:h-24 w-auto object-contain bg-transparent border-0 shadow-none -ml-2 select-none"
                />
              </button>
              <p className="text-xs text-neutral-400 tracking-[0.14em] mt-1">
                Property · Management · Investment
              </p>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-md font-light">
              A UK boutique property consultancy built on lived ownership, transparent staged
              pricing, and mutual respect between landlords, tenants, owners, and investors.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
              <button
                type="button"
                onClick={() => onOpenEnquiry('General Consultation')}
                className="px-5 py-2.5 bg-white text-[#0A0A0A] text-xs font-medium tracking-[0.04em] hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                Start an Enquiry
              </button>
              <button
                type="button"
                onClick={onOpenPortal}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-700 text-neutral-200 text-xs font-medium hover:border-white hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                Client Portal
              </button>
              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-700 text-neutral-200 text-xs font-medium hover:border-white hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileDown className="w-3.5 h-3.5" />
                Export PDF Dossier
              </button>
            </div>
          </div>

          {/* Practice Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs text-neutral-500 tracking-[0.12em]">Practice</p>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              {(
                [
                  ['home', 'Overview'],
                  ['residential', 'Residential Management'],
                  ['commercial', 'Commercial Management'],
                  ['investments', 'Investment & Acquisitions'],
                  ['charter', 'The Abbasid Charter'],
                  ['about', 'About & Founder Archive'],
                ] as [PageId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* UK Regulatory Framework */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs text-neutral-500 tracking-[0.12em]">
              UK Regulatory Disclosure
            </p>
            <div className="space-y-3 text-xs text-neutral-400 leading-relaxed border-t border-neutral-800 pt-4">
              <div className="flex justify-between gap-4 border-b border-neutral-900 pb-2.5">
                <span className="text-neutral-500">Client Money Protection</span>
                <span className="text-neutral-300 text-right">
                  Scheme Name &amp; Membership No.
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-neutral-900 pb-2.5">
                <span className="text-neutral-500">Redress Scheme</span>
                <span className="text-neutral-300 text-right">
                  The Property Ombudsman / PRS
                </span>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <span className="text-neutral-500">Company Registration</span>
                <span className="text-neutral-300 text-right">
                  Abbasid Property Ltd · England &amp; Wales
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statutory Notice & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="max-w-3xl leading-relaxed">
            We explain services accurately and do not guarantee legal compliance on behalf of
            landlords. Returns are indicative and never guaranteed. Values and income can fall as
            well as rise.
          </p>
          <p className="whitespace-nowrap shrink-0 text-neutral-400">
            © {new Date().getFullYear()} Abbasid Property. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
