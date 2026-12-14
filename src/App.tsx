/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { PageRoute, ModalType } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ActionModal } from './components/Modal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { ContactPage } from './pages/ContactPage';
import { DonationPage } from './pages/DonationPage';
import { BlogPage } from './pages/BlogPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { initAnalytics, trackPageView, trackEvent } from './analytics';
import { ArrowUp } from 'lucide-react';
import { PAGE_META, pathOf, pageFromPath, SITE_URL } from './routes';

export default function App({ initialPage = 'home' }: { initialPage?: PageRoute }) {
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialPage);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: ModalType;
  }>({
    isOpen: false,
    type: 'volunteer',
  });
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lastTrackedPage = useRef<PageRoute | null>(null);

  // Routing: real paths (/about/). Old #/about links still work and are moved to the real path.
  useEffect(() => {
    const sync = () => {
      const rawHash = window.location.hash.replace('#/', '').replace('#', '');
      if (rawHash === 'admin' || rawHash === 'workspace') {
        setModalState({ isOpen: true, type: 'workspace' });
        return;
      }
      const [hashPage, hashQuery] = rawHash.split('?');
      const fromHash = hashPage ? pageFromPath('/' + hashPage) : null;
      if (fromHash) {
        window.history.replaceState(null, '', pathOf(fromHash) + (hashQuery ? `?${hashQuery}` : ''));
        setCurrentPage(fromHash);
        return;
      }
      setCurrentPage(pageFromPath(window.location.pathname) || 'home');
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  // Each page gets its own title, description and canonical address
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + pathOf(currentPage));
    initAnalytics();
    if (lastTrackedPage.current !== currentPage) {
      lastTrackedPage.current = currentPage;
      trackPageView(pathOf(currentPage), meta.title);
    }
  }, [currentPage]);

  // Track scroll position for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: PageRoute, queryParams?: string) => {
    setCurrentPage(page);
    window.history.pushState(null, '', pathOf(page) + (queryParams ? `?${queryParams}` : ''));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModal = (type: ModalType) => {
    if (type === 'donate') trackEvent('click_donate', { method: 'donate_popup' });
    setModalState({ isOpen: true, type });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-stone-900 font-sans selection:bg-[#49B7C9] selection:text-white">
      {/* Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenModal={handleOpenModal}
      />

      {/* Main Dynamic View */}
      <main className="grow">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'programs' && (
          <ProgramsPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'get-involved' && (
          <GetInvolvedPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'contact' && (
          <ContactPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'donation' && (
          <DonationPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'blogs' && (
          <BlogPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
        {currentPage === 'thank-you' && (
          <ThankYouPage onNavigate={navigateTo} onOpenModal={handleOpenModal} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} onOpenModal={handleOpenModal} />

      {/* Global Interactive Modal */}
      <ActionModal
        isOpen={modalState.isOpen}
        type={modalState.type}
        onClose={handleCloseModal}
        onNavigate={navigateTo}
      />

      {/* Back to top floating button */}
      {showScrollTop && (
        <button
          id="scroll-to-top-btn"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0791AE] text-white shadow-lg hover:bg-[#067890] active:scale-95 transition-all"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}


