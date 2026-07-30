import type { AssignItemRow, TableAllocationLineGroup } from "../types/tableAllocation";

export const TABLE_ALLOCATION_COLUMNS = ["1st", "2nd", "3rd", "4th", "5th", "6th"] as const;

const style = (text: string, editable = false) =>
  ({ type: "style" as const, text, editable });
const text = (value: string) => ({ type: "text" as const, text: value });
const add = () => ({ type: "add" as const });
const empty = () => ({ type: "empty" as const });

export const tableAllocationGroups: TableAllocationLineGroup[] = [
  {
    seq: 1,
    rows: [
      [style("FIGS", true), add(), add(), add(), add(), add()],
      [text("SO1234-001"), empty(), empty(), empty(), empty(), empty()],
      [text("Shell"), empty(), empty(), empty(), empty(), empty()],
    ],
  },
  {
    seq: 2,
    rows: [
      [add(), add(), add(), add(), add(), add()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
    ],
  },
  {
    seq: 3,
    rows: [
      [add(), add(), add(), add(), add(), add()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
    ],
  },
  {
    seq: 4,
    rows: [
      [add(), add(), add(), add(), add(), add()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
    ],
  },
  {
    seq: 5,
    rows: [
      [add(), add(), add(), add(), add(), add()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
    ],
  },
  {
    seq: 6,
    rows: [
      [add(), add(), add(), add(), add(), add()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
      [empty(), empty(), empty(), empty(), empty(), empty()],
    ],
  },
];

export const ASSIGN_BRAND_OPTIONS = ["FIGS", "Nike", "Adidas"] as const;
export const ASSIGN_STYLE_OPTIONS = ["A9-23FX-LM8", "SO1234-001", "BX-8821-KR"] as const;
export const ASSIGN_PART_OPTIONS = ["Shell", "Lining", "Collar"] as const;

interface AssignRowSeed {
  supplierItem: string;
  poNo: string;
  fabricColor: string;
  sizes: AssignItemRow["sizes"];
  markerLength: string;
  layerQty: [string, string, string];
  layerQtyEditable: string;
}

const ASSIGN_ROW_SEEDS: AssignRowSeed[] = [
  {
    supplierItem: "A9-23FX-LM8",
    poNo: "UBN-VVD-SS26-001",
    fabricColor: "Black",
    sizes: { xs: "-", s: "1", m: "1, 2", l: "2", xl: "1", xxl: "-", ttl: "7" },
    markerLength: "10.8",
    layerQty: ["500", "215", "285"],
    layerQtyEditable: "50",
  },
  {
    supplierItem: "A9-23FX-LM8",
    poNo: "UBN-VVD-SS26-001",
    fabricColor: "Red",
    sizes: { xs: "1", s: "1, 2", m: "2", l: "1", xl: "-", xxl: "-", ttl: "5" },
    markerLength: "10.8",
    layerQty: ["250", "50", "200"],
    layerQtyEditable: "20",
  },
  {
    supplierItem: "Q2LMP-0842",
    poNo: "AAA-VVD-SS26-023",
    fabricColor: "Navy",
    sizes: { xs: "-", s: "1", m: "1", l: "1, 2", xl: "2", xxl: "1", ttl: "6" },
    markerLength: "9.8",
    layerQty: ["85", "20", "65"],
    layerQtyEditable: "20",
  },
  {
    supplierItem: "Q2LMP-0842",
    poNo: "AAA-VVD-SS26-023",
    fabricColor: "White",
    sizes: { xs: "1", s: "2", m: "1, 2", l: "3", xl: "-", xxl: "-", ttl: "7" },
    markerLength: "9.8",
    layerQty: ["125", "78", "47"],
    layerQtyEditable: "10",
  },
  {
    supplierItem: "XRK7-291",
    poNo: "BBB-ABC-SS26-011",
    fabricColor: "Black",
    sizes: { xs: "-", s: "-", m: "1", l: "2", xl: "1, 2", xxl: "1", ttl: "5" },
    markerLength: "11.2",
    layerQty: ["300", "120", "180"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "XRK7-291",
    poNo: "BBB-ABC-SS26-011",
    fabricColor: "Grey",
    sizes: { xs: "1", s: "1", m: "2", l: "1, 2", xl: "3", xxl: "-", ttl: "8" },
    markerLength: "11.2",
    layerQty: ["180", "60", "120"],
    layerQtyEditable: "30",
  },
  {
    supplierItem: "BX-8821-KR",
    poNo: "CCM-XYZ-FW25-014",
    fabricColor: "Olive",
    sizes: { xs: "-", s: "1", m: "3", l: "4", xl: "2", xxl: "1", ttl: "11" },
    markerLength: "12.5",
    layerQty: ["420", "200", "220"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "BX-8821-KR",
    poNo: "CCM-XYZ-FW25-014",
    fabricColor: "Navy",
    sizes: { xs: "2", s: "1, 2", m: "1", l: "-", xl: "-", xxl: "-", ttl: "4" },
    markerLength: "12.5",
    layerQty: ["150", "90", "60"],
    layerQtyEditable: "15",
  },
  {
    supplierItem: "TZM3-5567",
    poNo: "DGN-VVD-SS26-007",
    fabricColor: "Red",
    sizes: { xs: "-", s: "-", m: "1", l: "1", xl: "2", xxl: "3", ttl: "7" },
    markerLength: "8.6",
    layerQty: ["210", "110", "100"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "TZM3-5567",
    poNo: "DGN-VVD-SS26-007",
    fabricColor: "White",
    sizes: { xs: "1", s: "2", m: "3", l: "2", xl: "1", xxl: "-", ttl: "9" },
    markerLength: "8.6",
    layerQty: ["360", "140", "220"],
    layerQtyEditable: "40",
  },
  {
    supplierItem: "LKP9-0231",
    poNo: "EJT-ABC-FW25-032",
    fabricColor: "Black",
    sizes: { xs: "-", s: "1", m: "1, 2", l: "1, 2", xl: "1", xxl: "-", ttl: "6" },
    markerLength: "13.1",
    layerQty: ["275", "95", "180"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "LKP9-0231",
    poNo: "EJT-ABC-FW25-032",
    fabricColor: "Navy",
    sizes: { xs: "1", s: "1", m: "2", l: "3", xl: "4", xxl: "5", ttl: "16" },
    markerLength: "13.1",
    layerQty: ["600", "320", "280"],
    layerQtyEditable: "60",
  },
  {
    supplierItem: "A9-23FX-LM8",
    poNo: "AAA-VVD-SS26-023",
    fabricColor: "White",
    sizes: { xs: "-", s: "-", m: "1", l: "2", xl: "1", xxl: "-", ttl: "4" },
    markerLength: "10.8",
    layerQty: ["140", "60", "80"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "Q2LMP-0842",
    poNo: "UBN-VVD-SS26-001",
    fabricColor: "Grey",
    sizes: { xs: "1", s: "1, 2", m: "2", l: "1", xl: "-", xxl: "-", ttl: "5" },
    markerLength: "9.8",
    layerQty: ["190", "70", "120"],
    layerQtyEditable: "25",
  },
  {
    supplierItem: "XRK7-291",
    poNo: "CCM-XYZ-FW25-014",
    fabricColor: "Black",
    sizes: { xs: "-", s: "1", m: "1", l: "1, 2", xl: "2", xxl: "1", ttl: "6" },
    markerLength: "11.2",
    layerQty: ["230", "100", "130"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "BX-8821-KR",
    poNo: "BBB-ABC-SS26-011",
    fabricColor: "Red",
    sizes: { xs: "1", s: "2", m: "1, 2", l: "3", xl: "1", xxl: "-", ttl: "8" },
    markerLength: "12.5",
    layerQty: ["310", "150", "160"],
    layerQtyEditable: "35",
  },
  {
    supplierItem: "TZM3-5567",
    poNo: "EJT-ABC-FW25-032",
    fabricColor: "Olive",
    sizes: { xs: "-", s: "-", m: "2", l: "1", xl: "1", xxl: "-", ttl: "4" },
    markerLength: "8.6",
    layerQty: ["160", "80", "80"],
    layerQtyEditable: "",
  },
  {
    supplierItem: "LKP9-0231",
    poNo: "DGN-VVD-SS26-007",
    fabricColor: "Navy",
    sizes: { xs: "1", s: "1", m: "1, 2", l: "2", xl: "3", xxl: "1", ttl: "9" },
    markerLength: "13.1",
    layerQty: ["340", "180", "160"],
    layerQtyEditable: "45",
  },
];

export const assignItemRows: AssignItemRow[] = ASSIGN_ROW_SEEDS.map((seed, i) => ({
  id: `assign-${i + 1}`,
  ...seed,
}));
