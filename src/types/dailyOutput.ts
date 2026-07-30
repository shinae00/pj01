export interface DailyOutputPartMetrics {
  today: string;
  ttlCum: string;
  bCed: string;
}

export type DailyOutputPerItemRowKind = "data" | "subtotal" | "total";

export interface DailyOutputPerItemRow {
  id: string;
  kind: DailyOutputPerItemRowKind;
  showGmtInfo?: boolean;
  season?: string;
  brand?: string;
  style?: string;
  sopo?: string;
  color?: string;
  size?: string;
  orderQty?: string;
  body?: DailyOutputPartMetrics;
  lining?: DailyOutputPartMetrics;
  hood?: DailyOutputPartMetrics;
  pocketing?: DailyOutputPartMetrics;
  lineNo?: string;
  sewingToday?: string;
  sewingTtlCum?: string;
  sewingReturn?: string;
  sewingBCed?: string;
  sewingBCedDanger?: boolean;
}

export type DailyOutputPerTableRowKind = "data" | "total";

export interface DailyOutputPerTableRow {
  id: string;
  kind: DailyOutputPerTableRowKind;
  seq?: string;
  brand?: string;
  style?: string;
  color?: string;
  part?: string;
  sizes?: Record<"xs" | "s" | "m" | "l" | "xl" | "xxl" | "xxxl" | "ttl", string>;
  layerQty?: string;
  gmtQty?: string;
  markerLength?: string;
  fabricQty?: string;
  cutTime?: string;
  remark?: string;
}

export interface DailyOutputTableGroup {
  tableNo: number;
  rows: DailyOutputPerTableRow[];
}
