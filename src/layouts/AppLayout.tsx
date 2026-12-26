import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { MobileNav } from '../components/layout/MobileNav';
import { SmartWordModal } from '../components/smart-word/SmartWordModal';
import { SentenceInspectorDrawer } from '../components/smart-word/SentenceInspectorDrawer';
import { ContinueSentencesPrompt } from '../components/tenses/ContinueSentencesPrompt';

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--app-text)] flex flex-col antialiased relative overflow-x-hidden transition-colors duration-300">
      {/* Subtle Theme-Aware Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[130px]"
          style={{ backgroundColor: 'var(--glow-1)' }}
        />
        <div
          className="absolute top-1/3 -right-40 w-[460px] h-[460px] rounded-full blur-[130px]"
          style={{ backgroundColor: 'var(--glow-2)' }}
        />
        <div
          className="absolute -bottom-40 left-1/3 w-[480px] h-[480px] rounded-full blur-[130px]"
          style={{ backgroundColor: 'var(--glow-3)' }}
        />
      </div>

      {/* Sidebar for Desktop & Drawer for Mobile */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen relative z-10">
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-10 pb-28 lg:pb-14">
          <Outlet />
        </main>
      </div>

      {/* Mobile Floating Navigation Dock */}
      <MobileNav />

      {/* Universal Floating Modals & Drawers */}
      <SmartWordModal />
      <SentenceInspectorDrawer />
      <ContinueSentencesPrompt />
    </div>
  );
};
