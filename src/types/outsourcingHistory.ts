export type OutsourcingTask = "OUT" | "IN";

export interface OutsourcingHistoryRow {
  id: string;
  task: OutsourcingTask;
  type: string;
  supplier: string;
  dateTime: string;
  fabricSupplier: string;
  supplierItemNo: string;
  fabricColor: string;
  rollQty: number;
  fabricQty: number;
  brand: string;
  linkedStyleNo: string;
}

/** Full-width grid: fixed mins for compact cols, fr for flexible text cols */
export const OUTSOURCING_HISTORY_GRID_COLS =
  "minmax(88px, 0.7fr) minmax(140px, 1.15fr) minmax(128px, 1fr) minmax(136px, 1fr) minmax(136px, 1fr) minmax(128px, 1fr) minmax(112px, 0.95fr) minmax(72px, 0.55fr) minmax(80px, 0.6fr) minmax(72px, 0.5fr) minmax(96px, 0.65fr) minmax(180px, 1.35fr)";

export type OutsourcingHistoryVariant = "warehouse" | "cut";

export const outsourcingHistoryColumnsByVariant: Record<
  OutsourcingHistoryVariant,
  readonly { key: string; label: string; align: "left" | "center" | "right" }[]
> = {
  warehouse: [
    { key: "task", label: "Task", align: "left" },
    { key: "type", label: "Type", align: "left" },
    { key: "supplier", label: "Supplier", align: "left" },
    { key: "dateTime", label: "Date / Time", align: "left" },
    { key: "fabricSupplier", label: "Fabric Supplier", align: "left" },
    { key: "supplierItemNo", label: "Supplier Item #", align: "left" },
    { key: "fabricColor", label: "Fabric Color", align: "left" },
    { key: "rollQty", label: "Roll Q'ty", align: "right" },
    { key: "fabricQty", label: "Fabric Q'ty", align: "right" },
    { key: "qrList", label: "QR List", align: "right" },
    { key: "brand", label: "Brand", align: "left" },
    { key: "linkedStyleNo", label: "Linked Style #", align: "left" },
  ],
  cut: [
    { key: "task", label: "Task", align: "left" },
    { key: "type", label: "Type", align: "left" },
    { key: "supplier", label: "Supplier", align: "left" },
    { key: "dateTime", label: "Date / Time", align: "left" },
    { key: "fabricSupplier", label: "Fabric Supplier", align: "left" },
    { key: "supplierItemNo", label: "Supplier Item #", align: "left" },
    { key: "fabricColor", label: "Fabric Color", align: "left" },
    { key: "rollQty", label: "Panel Q'ty", align: "right" },
    { key: "fabricQty", label: "Fabric Q'ty", align: "right" },
    { key: "qrList", label: "Size BD", align: "right" },
    { key: "brand", label: "Brand", align: "left" },
    { key: "linkedStyleNo", label: "Linked Style #", align: "left" },
  ],
};

/** @deprecated use outsourcingHistoryColumnsByVariant */
export const outsourcingHistoryColumns = outsourcingHistoryColumnsByVariant.warehouse;
