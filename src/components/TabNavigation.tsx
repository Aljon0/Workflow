import { Grid3X3, Search, Upload } from "lucide-react";
import React from "react";
import type { TabType } from "../types";

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs = [
    { id: "upload" as TabType, label: "Upload", icon: Upload },
    { id: "search" as TabType, label: "Browse", icon: Search },
    { id: "organize" as TabType, label: "Organize", icon: Grid3X3 },
  ];

  return (
    <div className="border-b border-slate-200">
      <nav className="flex space-x-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium text-sm border-b-2 transition-all ${
                activeTab === tab.id
                  ? "border-slate-900 text-slate-900 bg-slate-50"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default TabNavigation;
