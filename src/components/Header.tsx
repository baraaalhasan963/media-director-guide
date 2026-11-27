import React, { useRef, useEffect } from 'react';
import { Search, Menu, KeyRound, UserRound } from 'lucide-react';
import { UserRole, ROLE_CONFIGS, RoleTabItem } from '../data/accessPins';
import { NAVIGATION_STRUCTURE, MainTabDef } from '../data/navigationStructure';

interface HeaderProps {
  currentRole: UserRole | null;
  activeTabId: string;
  onSelectTab: (tabId: string) => void;
  onOpenSearch: () => void;
  onToggleDrawer: () => void;
  onGoHome: () => void;
  onSwitchRole?: () => void;
  onOpenAdminPins?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  activeTabId,
  onSelectTab,
  onOpenSearch,
  onToggleDrawer,
  onGoHome,
  onSwitchRole,
  onOpenAdminPins
}) => {
  const activeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeBtnRef.current && scrollContainerRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeTabId]);

  // Determine which tabs to show based on role
  const isFullReference = currentRole === 'admin' || !currentRole;
  const roleConfig = currentRole ? ROLE_CONFIGS[currentRole] : null;

  return (
    <header className="bg-[#134F47] border-b border-[#E85B0D]/30 px-3 sm:px-6 py-2.5 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Right: Only the Logo (Cream Tone #FFF4E0) */}
        <div 
          onClick={onGoHome}
          className="flex items-center cursor-pointer select-none hover:opacity-90 transition-opacity flex-shrink-0"
          title="الرئيسية"
        >
          <img 
            src="assets/images/union-logo.svg" 
            alt="اتحاد الطلبة" 
            className="h-9 sm:h-10 w-auto brightness-0 invert sepia saturate-[250%] hue-rotate-[10deg] opacity-95 drop-shadow-sm"
            onError={(e) => { 
              const el = e.target as HTMLElement;
              el.style.display = 'none';
            }}
          />
        </div>

        {/* Center: Dynamic Navigation Tabs Tailored by Role */}
        <div 
          ref={scrollContainerRef}
          className={`${currentRole === 'director' ? 'hidden md:flex' : 'flex'} flex-1 items-center justify-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar px-2`}
        >
          {isFullReference ? (
            // Admin / Full Reference: Master Pillar Tabs
            NAVIGATION_STRUCTURE.map((main: MainTabDef) => {
              const isActive = main.id === activeTabId;
              return (
                <button
                  key={main.id}
                  ref={isActive ? activeBtnRef : null}
                  onClick={() => onSelectTab(main.id)}
                  className={`relative px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                    isActive
                      ? 'bg-[#E85B0D] text-white font-black shadow-xs'
                      : 'text-[#FFF4E0]/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{main.title}</span>
                </button>
              );
            })
          ) : (
            // Role-Specific Custom Tabs
            roleConfig?.defaultTabs.map((tab: RoleTabItem) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  ref={isActive ? activeBtnRef : null}
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                    isActive
                      ? 'bg-[#E85B0D] text-white font-black shadow-xs'
                      : 'text-[#FFF4E0]/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>{tab.title}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Left: Role Badge and Search / Drawer */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          
          {/* Active Role Badge (36x36 on mobile to match adjacent buttons, expands on desktop) */}
          <div
            className="w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 rounded-lg bg-[#FFF4E0] text-[#134F47] text-xs font-black shadow-xs border border-[#FFF4E0] flex items-center justify-center gap-1.5 select-none flex-shrink-0"
            title="مدير المكتب الإعلامي"
          >
            <UserRound className="w-4 h-4 text-[#71122B] flex-shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">مدير المكتب الإعلامي</span>
          </div>

          {/* Admin PIN Manager Button (if provided) */}
          {currentRole === 'admin' && onOpenAdminPins && (
            <button
              onClick={onOpenAdminPins}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#E85B0D] hover:bg-[#E85B0D]/80 text-white transition-all shadow-xs flex-shrink-0"
              title="إدارة وتوليد رموز PIN"
              aria-label="إدارة رموز PIN"
            >
              <KeyRound className="w-4 h-4" />
            </button>
          )}

          {/* Search Icon */}
          <button
            onClick={onOpenSearch}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-[#E85B0D]/30 text-[#FFF4E0] border border-white/15 transition-all shadow-xs flex-shrink-0"
            title="بحث فوري (Ctrl + F)"
            aria-label="بحث فوري"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Mobile Drawer (Full Reference or Director) */}
          {(isFullReference || currentRole === 'director') && (
            <button
              onClick={onToggleDrawer}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all md:hidden flex-shrink-0"
              title="القائمة الجانبية"
              aria-label="القائمة الجانبية"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
