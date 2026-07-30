import { listViewRows } from "./listViewRows";
import { kanbanColumns } from "./shipmentBoard";
import type { ShipmentDetailData, ShipmentPoListData } from "../types/shipmentDetail";

/** Figma node 158:72419 — primary mock */
const figmaDetail: ShipmentDetailData = {
  id: "1",
  title: "2025-09-25 Container",
  inWh: true,
  shipMode: "1-1. VESSEL",
  containerNo: "CBDE1354TA",
  sealNo: "8765432",
  blNo: "BL-NO-GRN-001",
  containerType: "FCL",
  consignee: "SIJE VINA",
  consigneeExtra: 2,
  portDep: "VNHPH",
  portDepDate: "2025.09.25",
  portArr: "KRICH",
  portArrDate: "2025.10.01",
  actualInFtyDate: "2026.07.15",
  blAttachments: ["filename.pdf", "filename.pdf", "file.pdf"],
  shippingDocuments: ["filename.pdf", "name.pdf", "file.pdf"],
  remark:
    "안녕하세요. 이 선적 건은 주간 컨테이너 배정 분량입니다. 항구 혼잡으로 인해 도착 예정 시간 지연예정",
};

const figmaPoList: ShipmentPoListData = {
  groups: [
    {
      supplier: "HuaFang",
      subtotal: 5000,
      rows: [
        {
          id: "hf-1",
          supplier: "HuaFang",
          supplierItemNo: "A9-23FX-LM8",
          fabricColor: "Black",
          mpoNo: "UBN-VVD-SS26-001",
          styleNo: "GRN-001, GRN-002",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "hf-2",
          mpoNo: "UBN-VVD-SS26-002",
          styleNo: "GRN-001",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "hf-3",
          mpoNo: "UBN-VVD-SS26-003",
          styleNo: "AAA04",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "hf-4",
          mpoNo: "UBN-VVD-SS26-005",
          styleNo: "GRN-002",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "hf-5",
          mpoNo: "UBN-VVD-SS26-004",
          styleNo: "ABC03",
          shippedQty: 1000,
          showConnect: true,
        },
      ],
    },
    {
      supplier: "Jefftex",
      subtotal: 5000,
      rows: [
        {
          id: "jt-1",
          supplier: "Jefftex",
          supplierItemNo: "JFT001",
          fabricColor: "Navy",
          mpoNo: "AAA-BBB-SS26-001",
          styleNo: "CCC-123",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "jt-2",
          mpoNo: "AAA-BBB-SS26-002",
          styleNo: "CCC-124, VBS87",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "jt-3",
          mpoNo: "AAA-BBB-SS26-003",
          styleNo: "VVBS87",
          shippedQty: 1000,
          showConnect: true,
        },
        {
          id: "jt-4",
          mpoNo: "AAA-BBB-SS26-004",
          styleNo: "CCC-125",
          shippedQty: 1000,
          showConnect: true,
        },
      ],
    },
  ],
  total: 10000,
};

function findKanbanCard(id: string) {
  for (const col of kanbanColumns) {
    const card = col.cards.find((c) => c.id === id);
    if (card) return card;
  }
  return undefined;
}

function buildDetailFromSources(id: string): ShipmentDetailData | undefined {
  const listRow = listViewRows.find((r) => r.id === id);
  const kanbanCard = findKanbanCard(id);

  if (!listRow && !kanbanCard) return undefined;

  const title = listRow?.shipmentTitle ?? kanbanCard?.containerNo ?? `Shipment ${id}`;
  const containerNo = listRow?.containerNo ?? kanbanCard?.containerNo ?? "-";

  return {
    id,
    title,
    inWh: listRow ? listRow.inWh === "ok" : Boolean(kanbanCard?.actualInFty),
    shipMode: listRow?.shipMode ?? kanbanCard?.modeLabel ?? "-",
    containerNo,
    sealNo: listRow?.sealNo,
    blNo: listRow?.blNo,
    containerType: "FCL",
    consignee: "SIJE VINA",
    consigneeExtra: 2,
    portDep: listRow?.portDep ?? "CNSHA",
    portDepDate: listRow?.etd ?? kanbanCard?.etd ?? "-",
    portArr: listRow?.portArr ?? "VNSGN",
    portArrDate: kanbanCard?.eta ?? listRow?.etd ?? "-",
    actualInFtyDate: kanbanCard?.actualInFty,
    blAttachments: ["filename.pdf"],
    shippingDocuments: ["name.pdf"],
    remark: kanbanCard?.description,
  };
}

export function getShipmentDetail(id: string): ShipmentDetailData {
  if (id === "1") return figmaDetail;
  return buildDetailFromSources(id) ?? { ...figmaDetail, id, title: `Shipment ${id}` };
}

export function getShipmentPoList(_id: string, parsed = false): ShipmentPoListData {
  if (!parsed) return figmaPoList;

  return {
    ...figmaPoList,
    groups: figmaPoList.groups.map((group) => ({
      ...group,
      rows: group.rows.map((row) => ({
        ...row,
        connected: true,
        inFtyQty: row.id === "hf-3" ? 500 : 1000,
      })),
    })),
  };
}
