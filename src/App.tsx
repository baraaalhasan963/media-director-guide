import React, { useState, useEffect } from 'react';
import { guideData, Part } from './data/guideData';
import { Header } from './components/Header';
import { CoverView } from './components/CoverView';
import { TableOfContents } from './components/TableOfContents';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { PartView } from './components/PartView';
import { SearchModal } from './components/SearchModal';
import { Drawer } from './components/Drawer';
import { DirectorRoleView } from './components/roles/DirectorRoleView';
import {
  UserRole,
  ROLE_CONFIGS,
} from './data/accessPins';
import { ArrowUp } from 'lucide-react';

export const App: React.FC = () => {
  // Authentication & Role State - Direct access to Director of Media Office
  const currentRole: UserRole = 'director';

  // Navigation State
  const [activeRoleTabId, setActiveRoleTabId] = useState<string>('dir-management');
  const [activeDirectorSubTab, setActiveDirectorSubTab] = useState<string>('');

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Keyboard shortcut Ctrl+F / Cmd+F for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'f' || e.key === 'F')) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Hash deep-linking
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;

    const matchedTab = ROLE_CONFIGS.director.defaultTabs.find(t => t.id === hash);
    if (matchedTab) {
      setActiveRoleTabId(hash);
      setActiveDirectorSubTab('');
    }
  }, []);

  const handleSelectRoleTab = (tabId: string) => {
    const tabs = ROLE_CONFIGS.director.defaultTabs;
    const target = tabs.find(t => t.id === tabId);
    if (target) {
      setActiveRoleTabId(tabId);
      setActiveDirectorSubTab('');
      window.location.hash = target.id;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectFromResult = (_partNum: number, secId?: string) => {
    if (secId) {
      window.location.hash = secId;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF4E0]/20 flex flex-col font-cairo">
      {/* Sticky Top Header with Integrated Role-based Tabs */}
      <div className="sticky top-0 left-0 right-0 z-50 shadow-md">
        <Header
          currentRole={currentRole}
          activeTabId={activeRoleTabId}
          onSelectTab={handleSelectRoleTab}
          onOpenSearch={() => setIsSearchOpen(true)}
          onToggleDrawer={() => setIsDrawerOpen(true)}
          onGoHome={() => handleSelectRoleTab('dir-management')}
        />
      </div>

      {/* Main Content Area */}
      <main className="max-w-6xl w-full mx-auto px-2 sm:px-4 md:px-6 py-3 sm:py-6 flex-1">
        <article className="bg-white border border-[#134F47]/15 rounded-2xl sm:rounded-3xl shadow-md sm:shadow-xl p-3 sm:p-7 md:p-9 relative">
          {/* Subtle Watermark Emblem (Isolated in clipped overlay to preserve sticky positioning) */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none" aria-hidden="true">
            <img 
              src="assets/images/union-emblem.svg" 
              alt="" 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.025]"
              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
            />
          </div>

          <div className="relative z-10">
            {/* Screen View: Active Tab Content */}
            <div className="no-print">
              <DirectorRoleView
                activeTabId={activeRoleTabId}
                activeSubTabId={activeDirectorSubTab}
                onSelectModule={handleSelectRoleTab}
                onSwitchRole={() => {}}
              />
            </div>

            {/* Print View: Full Guide Document */}
            <div className="hidden print-block space-y-12">
              <CoverView onStartGuide={() => {}} />
              <TableOfContents
                parts={guideData.parts}
                onSelectSubTab={() => {}}
              />
              <section className="p-4 mb-8">
                <h3 className="text-xl font-bold mb-4">{guideData.intro.title}</h3>
                <MarkdownRenderer content={guideData.intro.body} sectionId="print_intro" />
              </section>
              {guideData.parts.map((p: Part) => (
                <div key={p.num} className="page-break-after">
                  <PartView
                    part={p}
                    categoryTitle="وثيقة رسمية معتمدة"
                  />
                </div>
              ))}
            </div>

          </div>
        </article>
      </main>

      {/* Floating Action Button: Scroll to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 z-30 w-11 h-11 rounded-full bg-[#134F47] text-white border-2 border-[#E85B0D] flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all no-print"
        title="إلى الأعلى"
      >
        <ArrowUp className="w-5 h-5 text-[#FFF4E0]" />
      </button>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        parts={guideData.parts}
        onSelectResult={(pNum, sId) => handleSelectFromResult(pNum, sId)}
      />

      {/* Accordion Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        parts={guideData.parts}
        onSelectSubTab={() => {}}
        onSelectHome={() => handleSelectRoleTab('dir-management')}
        currentRole={currentRole}
        activeDirectorTabId={activeRoleTabId}
        activeDirectorSubTabId={activeDirectorSubTab}
        onSelectDirectorTopic={(moduleId, topicId) => {
          setActiveRoleTabId(moduleId);
          setActiveDirectorSubTab(topicId || '');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
