export type InWhStatus = "ok" | "not-yet";

export interface ListViewRow {
  id: string;
  shipMode: string;
  shipmentTitle: string;
  blNo?: string;
  containerNo?: string;
  sealNo?: string;
  portDep: string;
  portArr: string;
  etd: string;
  cbm: number;
  inWh: InWhStatus;
  qrEnabled: boolean;
  selected?: boolean;
}

export const listViewColumns = [
  { key: "shipMode", label: "Ship Mode", width: 120 },
  { key: "shipmentTitle", label: "Shipment Title", width: 248 },
  { key: "blNo", label: "B/L No.", width: 160 },
  { key: "containerNo", label: "Container No. (Tarcking No.)", width: 272 },
  { key: "sealNo", label: "Seal No.", width: 152 },
  { key: "portDep", label: "Port (Dep.)", width: 108 },
  { key: "portArr", label: "Port (Arr.)", width: 108 },
  { key: "etd", label: "ETD", width: 108 },
  { key: "cbm", label: "CBM", width: 80 },
  { key: "inWh", label: "In-WH", width: 116 },
  { key: "qr", label: "QR", width: 160 },
] as const;
