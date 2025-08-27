import { Camera, FileText, Receipt, Users } from "lucide-react";
import React from "react";
import type { CategoryStats } from "../types";
import { getColorClasses } from "../utils";

interface OverviewCardsProps {
  stats: CategoryStats;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({ stats }) => {
  const cards = [
    {
      title: "Lease Agreements",
      count: stats.leases,
      icon: FileText,
      color: "blue",
    },
    {
      title: "Invoices & Bills",
      count: stats.invoices,
      icon: Receipt,
      color: "emerald",
    },
    {
      title: "Property Docs",
      count: stats.properties,
      icon: Camera,
      color: "violet",
    },
    { title: "Total Files", count: stats.total, icon: Users, color: "slate" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`p-4 rounded-xl border ${getColorClasses(card.color)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon className="w-5 h-5" />
              <span className="text-2xl font-bold">{card.count}</span>
            </div>
            <p className="text-sm font-medium">{card.title}</p>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewCards;
