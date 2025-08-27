export const getFileIcon = (type: string) => {
  const iconMap = {
    lease: "text-blue-600",
    invoice: "text-emerald-600",
    property: "text-violet-600",
    document: "text-slate-600",
  };
  return iconMap[type as keyof typeof iconMap] || "text-slate-600";
};

export const getStatusBadge = (status: string) => {
  const statusMap = {
    processed: "bg-emerald-100 text-emerald-800",
    processing: "bg-amber-100 text-amber-800",
    pending: "bg-slate-100 text-slate-800",
  };
  return (
    statusMap[status as keyof typeof statusMap] || "bg-slate-100 text-slate-800"
  );
};

export const getColorClasses = (color: string) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    slate: "bg-slate-50 text-slate-700 border-slate-100",
  };
  return (
    colorMap[color as keyof typeof colorMap] ||
    "bg-slate-50 text-slate-700 border-slate-100"
  );
};
