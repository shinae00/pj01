import type { StyleRatioPlanRow } from "../types/styleRatioPlan";

/** Figma node 82:87210 — Style Ratio Plan (Main) */
export const styleRatioPlanTotalCount = 1232;

const styleNos = [
  "st0717-001",
  "494-00119928",
  "st0717-002",
  "494-00119929",
  "st0718-003",
  "494-00119930",
];

const parts = ["250418001", "250418002", "", "250418003", "", "250418004"];

export const styleRatioPlanRows: StyleRatioPlanRow[] = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  factory: "YIC Hannam",
  brand: "FIGS",
  season: "SS27",
  styleNo: styleNos[i % styleNos.length],
  part: parts[i % parts.length],
  supplierItem: "CNSHA",
}));
