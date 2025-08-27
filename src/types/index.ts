export interface FileItem {
  id: string;
  name: string;
  type: "lease" | "invoice" | "property" | "document";
  date: string;
  size: string;
  tenant?: string;
  property?: string;
  tags: string[];
  status: "processed" | "processing" | "pending";
}

export interface CategoryStats {
  leases: number;
  invoices: number;
  properties: number;
  total: number;
}

export type TabType = "upload" | "search" | "organize";
