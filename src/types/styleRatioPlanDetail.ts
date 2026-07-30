export type SizeKey = "xs" | "s" | "m" | "l" | "xl" | "xxl";

export type SizeQty = Record<SizeKey, number | null>;

export type RatioRowKind = "total" | "highlight" | "data" | "subtotal" | "grandtotal";

export interface RatioTableRow {
  kind: RatioRowKind;
  gmtColor?: string;
  type: string;
  sizes: SizeQty;
  ttl: number | null;
  remark?: string;
}

export type MaterialRowType = "PO (Remain)" | "CUT Q'ty" | "CUT Ratio" | "PO (B'ced)";

export interface MaterialTypeRow {
  type: MaterialRowType;
  sizes: SizeQty;
  ttl: number | null;
  /** CUT Ratio — size inputs (placeholder 0 when unset) */
  editableSizes?: boolean;
  layerQty?: number | null;
  markerLength?: number | null;
  editableLayerQty?: boolean;
  editableMarkerLength?: boolean;
  yy?: number | null;
  neededFabricQty?: number | null;
}

export interface MaterialTableGroup {
  no: number;
  gmtPo: string;
  gmtColor: string;
  fabricColor: string;
  typeRows: MaterialTypeRow[];
}

export interface StyleRatioPlanDetail {
  id: string;
  title: string;
  poFilter: string;
  gmtColorFilter: string;
  ratioRows: RatioTableRow[];
  materialGroups: MaterialTableGroup[];
}

export const RATIO_SIZE_KEYS: SizeKey[] = ["xs", "s", "m", "l", "xl", "xxl"];

export const RATIO_TABLE_COLS =
  "144px 8px 152px 2px 104px 104px 104px 105px 104px 104px 2px 104px minmax(200px, 1fr)";

/** Checkbox + No. fixed; GMT PO ~ Needed Fabric Q'ty equal width; separators fixed */
export const MATERIAL_TABLE_COLS =
  "40px 52px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 8px minmax(0,1fr) 2px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 2px minmax(0,1fr) 2px minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)";
