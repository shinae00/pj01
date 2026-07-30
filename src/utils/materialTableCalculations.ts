import type { MaterialTypeRow, SizeQty } from "../types/styleRatioPlanDetail";
import { RATIO_SIZE_KEYS } from "../types/styleRatioPlanDetail";

function sumSizes(sizes: SizeQty): number | null {
  if (RATIO_SIZE_KEYS.every((key) => sizes[key] == null)) return null;
  return RATIO_SIZE_KEYS.reduce((sum, key) => sum + (sizes[key] ?? 0), 0);
}

function subtractSizes(minuend: SizeQty, subtrahend: SizeQty): SizeQty {
  return RATIO_SIZE_KEYS.reduce<SizeQty>((acc, key) => {
    acc[key] =
      minuend[key] != null && subtrahend[key] != null
        ? minuend[key] - subtrahend[key]
        : null;
    return acc;
  }, { xs: null, s: null, m: null, l: null, xl: null, xxl: null });
}

/** Recalculate CUT Q'ty, YY (YD), Needed Fabric Q'ty, and PO (B'ced) from CUT Ratio inputs. */
export function recalculateMaterialTypeRows(typeRows: MaterialTypeRow[]): MaterialTypeRow[] {
  const cutRatioRow = typeRows.find((row) => row.type === "CUT Ratio");
  const poRemainRow = typeRows.find((row) => row.type === "PO (Remain)");
  const cutQtyIndex = typeRows.findIndex((row) => row.type === "CUT Q'ty");
  const cutRatioIndex = typeRows.findIndex((row) => row.type === "CUT Ratio");
  const poBcedIndex = typeRows.findIndex((row) => row.type === "PO (B'ced)");

  if (!cutRatioRow || cutQtyIndex === -1 || cutRatioIndex === -1) {
    return typeRows;
  }

  const { layerQty, markerLength, sizes: ratioSizes } = cutRatioRow;
  const ratioTtl = sumSizes(ratioSizes);

  const cutQtySizes = RATIO_SIZE_KEYS.reduce<SizeQty>((acc, key) => {
    const ratio = ratioSizes[key];
    acc[key] =
      ratio != null && layerQty != null ? ratio * layerQty : null;
    return acc;
  }, { xs: null, s: null, m: null, l: null, xl: null, xxl: null });

  const cutQtyTtl = sumSizes(cutQtySizes);
  // YY (YD) = Marker Length / TTL
  const yy =
    markerLength != null && ratioTtl != null && ratioTtl !== 0
      ? markerLength / ratioTtl
      : null;
  // Needed Fabric Q'ty (YD) = Layer Q'ty × Marker Length
  const neededFabricQty =
    layerQty != null && markerLength != null ? layerQty * markerLength : null;

  const poBcedSizes = poRemainRow
    ? subtractSizes(poRemainRow.sizes, cutQtySizes)
    : { xs: null, s: null, m: null, l: null, xl: null, xxl: null };
  const poBcedTtl =
    poRemainRow?.ttl != null && cutQtyTtl != null
      ? poRemainRow.ttl - cutQtyTtl
      : null;

  return typeRows.map((row, index) => {
    if (index === cutRatioIndex) {
      return { ...row, ttl: ratioTtl, yy, neededFabricQty };
    }
    if (index === cutQtyIndex) {
      return { ...row, sizes: cutQtySizes, ttl: cutQtyTtl };
    }
    if (index === poBcedIndex) {
      return { ...row, sizes: poBcedSizes, ttl: poBcedTtl };
    }
    return row;
  });
}
