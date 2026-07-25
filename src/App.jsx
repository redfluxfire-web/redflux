import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SolutionsMatrix from './components/SolutionsMatrix';
import ComplianceEstimator from './components/ComplianceEstimator';
import ProductCatalog from './components/ProductCatalog';
import AMCServices from './components/AMCServices';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import SpecSheetModal from './components/SpecSheetModal';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [specModalOpen, setSpecModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [estimatorData, setEstimatorData] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleOpenQuoteModal = (data = null) => {
    if (data && typeof data === 'object') {
      setEstimatorData(data);
    }
    setQuoteModalOpen(true);
  };

  const handleOpenSpecModal = (product) => {
    setSelectedProduct(product);
    setSpecModalOpen(true);
  };

  const handleDownloadCapability = () => {
    // Open spec modal with capability statement or trigger direct spec preview
    const capabilityDoc = {
      id: 'capability-statement',
      title: 'REDFLUX Corporate Capability Statement 2026',
      category: 'ENTERPRISE PROFILE',
      code: 'ISO 9001:2015 REGISTERED',
      description: 'Comprehensive EPC portfolio, engineering team credentials, pump house design standards, and turnkey project track record across 140+ commercial sites.',
      specs: [
        'Turnkey EPC Execution Capabilities (Hydrants, Sprinklers, Deluge)',
        'Class-A License Holder for High-Rise NOC Certifications',
        'FM-200 / NOVEC 1230 Clean Agent System Design Center',
        '24/7 Control Room SLA Response Guarantee (< 30 Mins)'
      ]
    };
    setSelectedProduct(capabilityDoc);
    setSpecModalOpen(true);
  };

  const handleSelectSolution = (solutionTitle) => {
    showToast(`Engineering spec template selected for: ${solutionTitle}`);
    handleOpenQuoteModal();
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-brand selection:text-white font-body antialiased">
      
      {/* Navigation Header */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Page Sections */}
      <main>
        <Hero
          onOpenEstimator={scrollToEstimator}
          onDownloadCapability={handleDownloadCapability}
        />
        <SolutionsMatrix
          onSelectSolution={handleSelectSolution}
        />
        <ComplianceEstimator
          onRequestQuote={(data) => handleOpenQuoteModal(data)}
        />
        <ProductCatalog
          onOpenSpecModal={handleOpenSpecModal}
        />
        <AMCServices
          onOpenQuoteModal={() => handleOpenQuoteModal()}
        />
      </main>

      {/* Contact & Footer Section */}
      <Footer />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        estimatorData={estimatorData}
      />

      <SpecSheetModal
        isOpen={specModalOpen}
        onClose={() => setSpecModalOpen(false)}
        product={selectedProduct}
      />

      {/* Dynamic Toast Feedback Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 card rounded-2xl bg-paper px-5 py-4 flex items-center gap-3 text-xs font-semibold text-ink animate-fadeIn">
          <span className="w-2 h-2 rounded-full led led-live"></span>
          <CheckCircle2 className="w-4 h-4 text-brand" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
