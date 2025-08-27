import React, { useState } from "react";
import { TabNavigation } from "./components/TabNavigation";
import type { TabType } from "./types";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("upload");

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200">
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          <div className="p-8"></div>
        </div>
      </main>
    </div>
  );
};

export default App;
