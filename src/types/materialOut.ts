export type OutColumnStatus = "requested" | "ready" | "out";

export interface MaterialOutCard {
  id: string;
  title: string;
  description: string;
  itemCode: string;
  qty: string;
  status: OutColumnStatus;
}

export interface OutKanbanColumn {
  id: OutColumnStatus;
  title: string;
  count: number;
  subtitle: string;
  accent: string;
  iconBg: string;
  cards: MaterialOutCard[];
}

export interface GarmentRow {
  id: string;
  season: string;
  brand: string;
  styleNo: string;
  poNo: string;
  description: string;
  color: string;
  qty: number;
  checked?: boolean;
  highlighted?: boolean;
  warning?: boolean;
}

export interface MaterialRow {
  id: string;
  supplier: string;
  supplierItemNo: string;
  description: string;
  part: string;
  color: string;
  rqty: number;
  aqty: number;
  checked?: boolean;
  ready: "click" | "ready";
}

export interface MaterialOutDetail {
  id: string;
  title: string;
  site: string;
  plannedCutDate: string;
  styleCount: number;
  buyerPoCount: number;
  materialItemCount: number;
  garments: GarmentRow[];
  materials: MaterialRow[];
}
