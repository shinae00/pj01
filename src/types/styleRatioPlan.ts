export interface StyleRatioPlanRow {
  id: string;
  factory: string;
  brand: string;
  season: string;
  styleNo: string;
  part: string;
  supplierItem: string;
}

export const styleRatioPlanColumns = [
  { key: "factory", label: "Factory", width: "200px" },
  { key: "brand", label: "Brand", width: "200px" },
  { key: "season", label: "Season", width: "140px" },
  { key: "styleNo", label: "Style no.", width: "460px" },
  { key: "part", label: "Part", width: "314px" },
  { key: "supplierItem", label: "Supplier ITEM#", width: "minmax(200px, 1fr)" },
] as const;
