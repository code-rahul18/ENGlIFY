import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { MobileNav } from '../components/layout/MobileNav';
import { SmartWordModal } from '../components/smart-word/SmartWordModal';
import { SentenceInspectorDrawer } from '../components/smart-word/SentenceInspectorDrawer';
import { ContinueSentencesPrompt } from '../components/tenses/ContinueSentencesPrompt';
import { QuickGuideModal } from '../components/common/QuickGuideModal';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleOpen = () => setGuideOpen(true);
    window.addEventListener('englify:open-guide', handleOpen);
    return () => window.removeEventListener('englify:open-guide', handleOpen);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--app-text)] flex flex-col antialiased relative overflow-x-hidden transition-colors duration-300">
      {/* Sidebar for Desktop & Drawer for Mobile */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen relative z-10">
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-12 py-4 sm:py-10 pb-28 lg:pb-14">
          <Outlet />
        </main>
      </div>

      {/* Mobile Floating Navigation Dock */}
      <MobileNav />

      {/* Universal Floating Modals & Drawers */}
      <SmartWordModal />
      <SentenceInspectorDrawer />
      <ContinueSentencesPrompt />
      <QuickGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
};
