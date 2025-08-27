import { Archive, Bell, Settings } from "lucide-react";
import React from "react";

interface HeaderProps {
  totalFiles: number;
}

export const Header: React.FC<HeaderProps> = ({ totalFiles }) => (
  <header className="bg-white shadow-sm border-b">
    <div className="max-w-7xl mx-auto px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="p-2 bg-slate-900 rounded-lg">
            <Archive className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Filing System
            </h1>
            <p className="text-sm text-slate-500">
              {totalFiles} documents managed
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  </header>
);

export default Header;
