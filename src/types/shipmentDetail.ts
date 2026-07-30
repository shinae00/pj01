export interface ShipmentDetailData {
  id: string;
  title: string;
  inWh: boolean;
  shipMode: string;
  containerNo: string;
  sealNo?: string;
  blNo?: string;
  containerType: string;
  consignee: string;
  consigneeExtra?: number;
  portDep: string;
  portDepDate: string;
  portArr: string;
  portArrDate: string;
  actualInFtyDate?: string;
  blAttachments: string[];
  shippingDocuments: string[];
  remark?: string;
}

export interface PoListRow {
  id: string;
  supplier?: string;
  supplierItemNo?: string;
  fabricColor?: string;
  mpoNo: string;
  styleNo: string;
  shippedQty: number;
  inFtyQty?: number;
  showConnect?: boolean;
  connected?: boolean;
}

export interface ParsingMappingRow {
  id: string;
  document: string;
  supplierItemNo: string;
  system: string;
}

export interface QrDplRow {
  id: string;
  supplier: string;
  supplierItemNo: string;
  fabricColor: string;
  lotNo: number;
  rollNo: number;
  qty: number;
  qr: string;
}

export interface PoListGroup {
  supplier: string;
  rows: PoListRow[];
  subtotal: number;
}

export interface ShipmentPoListData {
  groups: PoListGroup[];
  total: number;
}
