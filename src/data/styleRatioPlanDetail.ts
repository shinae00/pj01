import { styleRatioPlanRows } from "./styleRatioPlan";
import type {
  MaterialTableGroup,
  MaterialTypeRow,
  RatioTableRow,
  SizeQty,
  StyleRatioPlanDetail,
} from "../types/styleRatioPlanDetail";

function sizes(
  xs: number | null,
  s: number | null,
  m: number | null,
  l: number | null,
  xl: number | null,
  xxl: number | null,
): SizeQty {
  return { xs, s, m, l, xl, xxl };
}

const defaultRatioRows: RatioTableRow[] = [
  // TOTAL section (yellow)
  {
    kind: "total",
    gmtColor: "TOTAL",
    type: "GMT Q'TY",
    sizes: sizes(1200, 2200, 4200, 2200, 2200, 1200),
    ttl: 11000,
    remark: "Text",
  },
  {
    kind: "highlight",
    type: "PLANNED (CUM)",
    sizes: sizes(1400, 2600, 4600, 4400, 4400, 4000),
    ttl: 17000,
    remark: "Text",
  },
  {
    kind: "highlight",
    type: "UN-PLANNED",
    sizes: sizes(1400, 2600, 4600, 4400, 4400, 4000),
    ttl: 17000,
    remark: "Text",
  },
  {
    kind: "subtotal",
    type: "Sub.TTL",
    sizes: sizes(2600, 4800, 8800, 6600, 5200, 6600),
    ttl: 28000,
  },
  // BLACK section
  {
    kind: "data",
    gmtColor: "BLACK",
    type: "GMT Q'TY",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
    remark: "Text",
  },
  {
    kind: "data",
    type: "PLANNED (CUM)",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
  },
  {
    kind: "data",
    type: "UN-PLANNED",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
  },
  {
    kind: "subtotal",
    type: "Sub.TTL",
    sizes: sizes(600, 800, 1200, 800, 600, 800),
    ttl: 4000,
  },
  // RED section
  {
    kind: "data",
    gmtColor: "RED",
    type: "GMT Q'TY",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
    remark: "Text",
  },
  {
    kind: "data",
    type: "PLANNED (CUM)",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
  },
  {
    kind: "data",
    type: "UN-PLANNED",
    sizes: sizes(600, 800, 1200, 800, 800, 600),
    ttl: 4000,
  },
  // G.TTL
  {
    kind: "grandtotal",
    type: "G.TTL",
    sizes: sizes(3200, 5600, 10000, 7400, 5800, 7400),
    ttl: 32000,
  },
];

const cutQtySizes = sizes(1400, 2600, 4600, 4400, 4400, 4400);

const defaultTypeRows: MaterialTypeRow[] = [
  {
    type: "PO (Remain)",
    sizes: sizes(1200, 2200, 4200, 2200, 2200, 2200),
    ttl: 11000,
  },
  {
    type: "CUT Q'ty",
    sizes: cutQtySizes,
    ttl: 17000,
  },
  {
    type: "CUT Ratio",
    sizes: sizes(null, null, null, null, null, null),
    ttl: 17000,
    editableSizes: true,
    editableLayerQty: true,
    editableMarkerLength: true,
    layerQty: null,
    markerLength: null,
    yy: null,
    neededFabricQty: null,
  },
  {
    type: "PO (B'ced)",
    sizes: sizes(null, null, null, null, null, null),
    ttl: null,
  },
];

function materialGroup(no: number): MaterialTableGroup {
  return {
    no,
    gmtPo: "PO1234",
    gmtColor: "BLACK",
    fabricColor: "BLACK",
    typeRows: defaultTypeRows.map((row) => ({ ...row, sizes: { ...row.sizes } })),
  };
}

const defaultMaterialGroups: MaterialTableGroup[] = [1, 2, 3, 4].map(materialGroup);

const detailById = new Map<string, StyleRatioPlanDetail>();

styleRatioPlanRows.forEach((row, index) => {
  detailById.set(row.id, {
    id: row.id,
    title: index === 0 ? "1000362-003" : row.styleNo,
    poFilter: "PO 1234, PO VM234, PO09872",
    gmtColorFilter: "GMT Color Black",
    ratioRows: defaultRatioRows,
    materialGroups: defaultMaterialGroups,
  });
});

export function getStyleRatioPlanDetail(id: string): StyleRatioPlanDetail {
  return (
    detailById.get(id) ?? {
      id,
      title: "1000362-003",
      poFilter: "PO 1234, PO VM234, PO09872",
      gmtColorFilter: "GMT Color Black",
      ratioRows: defaultRatioRows,
      materialGroups: defaultMaterialGroups,
    }
  );
}
