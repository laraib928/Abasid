import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ASSETS, type InvestmentListing, type PageId } from './data/abbasidData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import {
  PageTransitionStage,
  ReadingProgressBar,
} from './components/ArchitecturalMotion';
import {
  ArchivalLightbox,
  ClientPortalModal,
  EnquiryDrawer,
  ExportPdfModal,
  PropertyDetailModal,
  ToastNotification,
  type LightboxItem,
} from './components/Modals';
import { HomePage } from './pages/HomePage';
import { ResidentialPage } from './pages/ResidentialPage';
import { CommercialPage } from './pages/CommercialPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { CharterPage } from './pages/CharterPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [presetTier, setPresetTier] = useState<string | undefined>(undefined);
  const [founderPhoto, setFounderPhoto] = useState<string>(ASSETS.founderPortrait);
  const [customScans, setCustomScans] = useState<Record<string, string>>({});

  // Global Modals & Drawers
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('General Property Consultation');
  const [activeProperty, setActiveProperty] = useState<InvestmentListing | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [printAllMode, setPrintAllMode] = useState(false);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // ESC key handler for active modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxItem) setLightboxItem(null);
      else if (activeProperty) setActiveProperty(null);
      else if (enquiryOpen) setEnquiryOpen(false);
      else if (portalOpen) setPortalOpen(false);
      else if (exportOpen) setExportOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, activeProperty, enquiryOpen, portalOpen, exportOpen]);

  const handleNavigate = useCallback((page: PageId, tier?: string) => {
    setActivePage(page);
    setPresetTier(tier);
    window.scrollTo(0, 0);
  }, []);

  const handleOpenEnquiry = useCallback((subject?: string) => {
    setEnquirySubject(subject || 'General Property Consultation');
    setEnquiryOpen(true);
  }, []);

  const handleUploadScan = useCallback(
    (id: string, dataUrl: string) => {
      setCustomScans((prev) => ({ ...prev, [id]: dataUrl }));
      setLightboxItem((prev) =>
        prev && prev.id === id ? { ...prev, customScan: dataUrl } : prev,
      );
      notify('Original archival scan attached and ready for PDF export.');
    },
    [notify],
  );

  const handlePrintCurrent = useCallback(() => {
    setExportOpen(false);
    setPrintAllMode(false);
    window.setTimeout(() => window.print(), 180);
  }, []);

  const handlePrintFull = useCallback(() => {
    setExportOpen(false);
    setPrintAllMode(true);
    window.setTimeout(() => {
      window.print();
      window.setTimeout(() => setPrintAllMode(false), 500);
    }, 250);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
        />

        {!printAllMode && <ReadingProgressBar />}

        <main className="flex-1">
          {printAllMode ? (
            <div>
              <HomePage
                founderPhoto={founderPhoto}
                onUpdateFounderPhoto={setFounderPhoto}
                onNavigate={handleNavigate}
                onOpenEnquiry={handleOpenEnquiry}
                onOpenProperty={setActiveProperty}
                onOpenPortal={() => setPortalOpen(true)}
                onNotify={notify}
              />
              <div className="print-break-before">
                <ResidentialPage initialTier={presetTier} onNotify={notify} />
              </div>
              <div className="print-break-before">
                <CommercialPage onNotify={notify} />
              </div>
              <div className="print-break-before">
                <InvestmentsPage onOpenProperty={setActiveProperty} onNotify={notify} />
              </div>
              <div className="print-break-before">
                <CharterPage onOpenEnquiry={handleOpenEnquiry} />
              </div>
              <div className="print-break-before">
                <AboutPage
                  founderPhoto={founderPhoto}
                  onUpdateFounderPhoto={setFounderPhoto}
                  customScans={customScans}
                  onUploadScan={handleUploadScan}
                  onOpenLightbox={setLightboxItem}
                  onNotify={notify}
                />
              </div>
            </div>
          ) : (
            <PageTransitionStage pageKey={activePage}>
              {activePage === 'home' && (
                <HomePage
                  founderPhoto={founderPhoto}
                  onUpdateFounderPhoto={setFounderPhoto}
                  onNavigate={handleNavigate}
                  onOpenEnquiry={handleOpenEnquiry}
                  onOpenProperty={setActiveProperty}
                  onOpenPortal={() => setPortalOpen(true)}
                  onNotify={notify}
                />
              )}
              {activePage === 'residential' && (
                <ResidentialPage initialTier={presetTier} onNotify={notify} />
              )}
              {activePage === 'commercial' && <CommercialPage onNotify={notify} />}
              {activePage === 'investments' && (
                <InvestmentsPage onOpenProperty={setActiveProperty} onNotify={notify} />
              )}
              {activePage === 'charter' && <CharterPage onOpenEnquiry={handleOpenEnquiry} />}
              {activePage === 'about' && (
                <AboutPage
                  founderPhoto={founderPhoto}
                  onUpdateFounderPhoto={setFounderPhoto}
                  customScans={customScans}
                  onUploadScan={handleUploadScan}
                  onOpenLightbox={setLightboxItem}
                  onNotify={notify}
                />
              )}
            </PageTransitionStage>
          )}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenPortal={() => setPortalOpen(true)}
          onOpenExport={() => setExportOpen(true)}
        />

        {/* Interactive Animated Modals & Drawers */}
        <EnquiryDrawer
          open={enquiryOpen}
          initialSubject={enquirySubject}
          onClose={() => setEnquiryOpen(false)}
          onSuccess={notify}
        />

        <PropertyDetailModal
          listing={activeProperty}
          onClose={() => setActiveProperty(null)}
          onRequestPack={(listing, email) =>
            notify(`Evidenced investment pack for "${listing.title}" requested for ${email}.`)
          }
        />

        <ClientPortalModal
          open={portalOpen}
          onClose={() => setPortalOpen(false)}
          onDownloadStatement={(label) =>
            notify(`Prepared ${label} (Phase 3 Landlord Portal preview).`)
          }
        />

        <ExportPdfModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          onPrintCurrent={handlePrintCurrent}
          onPrintFull={handlePrintFull}
        />

        <ArchivalLightbox
          item={lightboxItem}
          onClose={() => setLightboxItem(null)}
          onUploadScan={handleUploadScan}
        />

        <ToastNotification message={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
