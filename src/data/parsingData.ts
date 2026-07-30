import type { ParsingMappingRow, QrDplRow } from "../types/shipmentDetail";

export const SUPPLIER_OPTIONS = ["HuaFang", "Jefftex"] as const;
export const SUPPLIER_ITEM_OPTIONS = ["jft001", "bbb01", "A9-23FX-LM8"] as const;

export const parsingMappingRows: ParsingMappingRow[] = [
  { id: "1", document: "HuaFang", supplierItemNo: "A9-23FX-LM8", system: "" },
  { id: "2", document: "Jefftex", supplierItemNo: "JFT001", system: "" },
  { id: "3", document: "Jefftex", supplierItemNo: "JFT002", system: "" },
  { id: "4", document: "BBBB", supplierItemNo: "BBB01", system: "" },
  { id: "5", document: "CCCCC", supplierItemNo: "BBBB02", system: "" },
];

/** Figma node 162:69516 */
export const qrDplRows: QrDplRow[] = [
  {
    id: "1",
    supplier: "HuaFang",
    supplierItemNo: "A9-23FX-LM8",
    fabricColor: "Black",
    lotNo: 1,
    rollNo: 1,
    qty: 95,
    qr: "ST-26-001",
  },
  {
    id: "2",
    supplier: "HuaFang",
    supplierItemNo: "A9-23FX-LM8",
    fabricColor: "Black",
    lotNo: 1,
    rollNo: 2,
    qty: 120,
    qr: "ST-26-002",
  },
  {
    id: "3",
    supplier: "HuaFang",
    supplierItemNo: "A9-23FX-LM8",
    fabricColor: "Black",
    lotNo: 1,
    rollNo: 3,
    qty: 100,
    qr: "ST-26-003",
  },
  {
    id: "4",
    supplier: "HuaFang",
    supplierItemNo: "A9-23FX-LM8",
    fabricColor: "Black",
    lotNo: 2,
    rollNo: 1,
    qty: 150,
    qr: "ST-26-004",
  },
  {
    id: "5",
    supplier: "HuaFang",
    supplierItemNo: "A9-23FX-LM8",
    fabricColor: "Black",
    lotNo: 2,
    rollNo: 2,
    qty: 100,
    qr: "ST-26-005",
  },
];
