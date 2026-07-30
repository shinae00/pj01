export type TableAllocationCellType = "empty" | "add" | "text" | "style";

export interface TableAllocationCell {
  type: TableAllocationCellType;
  text?: string;
  editable?: boolean;
}

export interface TableAllocationLineGroup {
  seq: number;
  rows: TableAllocationCell[][];
}

export interface AssignItemRow {
  id: string;
  supplierItem: string;
  poNo: string;
  fabricColor: string;
  sizes: Record<"xs" | "s" | "m" | "l" | "xl" | "xxl" | "ttl", string>;
  markerLength: string;
  layerQty: [string, string, string];
  layerQtyEditable?: string;
}
