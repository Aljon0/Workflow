import { useMemo, useState } from "react";
import type { CategoryStats, FileItem } from "../types";

export const useFileData = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const files: FileItem[] = [
    {
      id: "1",
      name: "Commercial_Lease_Downtown_2024.pdf",
      type: "lease",
      date: "2024-03-15",
      size: "2.4 MB",
      tenant: "Tech Solutions Inc.",
      property: "450 Business Plaza",
      tags: ["commercial", "lease", "2024"],
      status: "processed",
    },
    {
      id: "2",
      name: "Utility_Bills_March_2024.pdf",
      type: "invoice",
      date: "2024-03-28",
      size: "856 KB",
      property: "123 Residential Ave",
      tags: ["utilities", "march", "bills"],
      status: "processed",
    },
    {
      id: "3",
      name: "Property_Inspection_Report.pdf",
      type: "property",
      date: "2024-03-20",
      size: "5.2 MB",
      property: "789 Garden Street",
      tags: ["inspection", "maintenance", "report"],
      status: "processing",
    },
    {
      id: "4",
      name: "Residential_Lease_Agreement.pdf",
      type: "lease",
      date: "2024-03-12",
      size: "1.8 MB",
      tenant: "Johnson Family",
      property: "123 Residential Ave",
      tags: ["residential", "lease", "family"],
      status: "processed",
    },
  ];

  const filteredFiles = useMemo(
    () =>
      files.filter(
        (file) =>
          file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          file.tenant?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          file.property?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          file.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase())
          )
      ),
    [searchQuery]
  );

  const stats: CategoryStats = useMemo(
    () => ({
      leases: files.filter((f) => f.type === "lease").length,
      invoices: files.filter((f) => f.type === "invoice").length,
      properties: files.filter((f) => f.type === "property").length,
      total: files.length,
    }),
    []
  );

  return {
    files,
    filteredFiles,
    stats,
    searchQuery,
    setSearchQuery,
  };
};
