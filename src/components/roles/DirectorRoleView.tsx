import type React from 'react';
import { DIRECTOR_MODULES, getDirectorModuleById } from '../../data/roles/directorStructure';
import { DirectorDocumentationView } from './DirectorDocumentationView';
import { DirectorManagementView } from './DirectorManagementView';
import { DirectorPlanningView } from './DirectorPlanningView';
import { DirectorProductionView } from './DirectorProductionView';
import { DirectorPublishingView } from './DirectorPublishingView';

interface DirectorRoleViewProps {
  activeTabId: string;
  activeSubTabId?: string;
  onSelectModule: (moduleId: string) => void;
  onSwitchRole: () => void;
}

export const DirectorRoleView: React.FC<DirectorRoleViewProps> = ({ activeTabId, activeSubTabId, onSelectModule }) => {
  const activeModule = getDirectorModuleById(activeTabId) || DIRECTOR_MODULES[0];

  return (
    <div key={activeModule.id} className="space-y-4 sm:space-y-6 font-cairo select-none animate-tab-enter">
      {/* Mobile-Only Module Navigation Ribbon */}
      <div className="md:hidden pb-1 -mx-1 px-1 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 w-max">
          {DIRECTOR_MODULES.map((mod) => {
            const isActive = mod.id === activeTabId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#E85B0D] text-white shadow-xs'
                    : 'bg-[#134F47]/5 text-[#134F47] hover:bg-[#134F47]/10'
                }`}
              >
                {mod.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Title */}
      <h1 className="text-lg sm:text-2xl font-black text-[#134F47] pb-2 sm:pb-3 border-b border-[#134F47]/15">
        {activeModule.title}
      </h1>

      {activeModule.id === 'dir-management' && (
        <DirectorManagementView topics={activeModule.topics} externalSubTabId={activeSubTabId} />
      )}
      {activeModule.id === 'dir-planning' && (
        <DirectorPlanningView topics={activeModule.topics} externalSubTabId={activeSubTabId} />
      )}
      {activeModule.id === 'dir-production' && (
        <DirectorProductionView topics={activeModule.topics} externalSubTabId={activeSubTabId} />
      )}
      {activeModule.id === 'dir-publishing' && (
        <DirectorPublishingView topics={activeModule.topics} externalSubTabId={activeSubTabId} />
      )}
      {activeModule.id === 'dir-documentation' && (
        <DirectorDocumentationView topics={activeModule.topics} externalSubTabId={activeSubTabId} />
      )}
    </div>
  );
};
