import React, { useEffect, useRef } from 'react';

export interface SubTabItem {
  id: string;
  label: string;
}

interface StickySubTabsProps {
  items: SubTabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  gridColsClass?: string;
}

/**
 * Floating sticky sub-tabs navigation: always single-row flexible flex with
 * natural button widths, horizontal scroll when needed, and frosted-glass blur.
 */
export const StickySubTabs: React.FC<StickySubTabsProps> = ({ items, activeId, onSelect }) => {
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeId]);

  return (
    <div className="sticky top-[52px] sm:top-[68px] z-30 py-1 sm:py-1.5 flex justify-center transition-all -mx-1 sm:mx-0">
      <div className="w-full sm:w-fit max-w-full bg-[#FFF4E0]/95 sm:bg-[#134F47]/10 backdrop-blur-xl shadow-md sm:shadow-lg shadow-[#134F47]/10 border border-[#134F47]/20 ring-1 ring-white/60 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl flex flex-nowrap items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
        {items.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={isSelected ? activeBtnRef : null}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-xs transition-all duration-200 active:scale-95 cursor-pointer whitespace-nowrap text-center flex-shrink-0 ${
                isSelected
                  ? 'bg-[#134F47] text-[#FFF4E0] shadow-xs font-black'
                  : 'bg-white/90 hover:bg-white text-[#134F47] border border-[#134F47]/15 font-bold'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  isSelected ? 'bg-[#E85B0D]' : 'bg-[#134F47]/35'
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
