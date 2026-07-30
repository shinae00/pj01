import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getStyleRatioPlanDetail } from "../data/styleRatioPlanDetail";
import { StyleRatioPlanDetailChrome } from "../components/styleRatioPlan/StyleRatioPlanDetailChrome";
import { StyleRatioPlanDetailFilters } from "../components/styleRatioPlan/StyleRatioPlanDetailFilters";
import { StyleRatioPlanMaterialControlBar } from "../components/styleRatioPlan/StyleRatioPlanMaterialControlBar";
import {
  StyleRatioPlanDetailFooter,
  StyleRatioPlanMaterialTables,
} from "../components/styleRatioPlan/StyleRatioPlanMaterialTables";
import { StyleRatioPlanRatioTable } from "../components/styleRatioPlan/StyleRatioPlanRatioTable";
import type { MaterialTypeRow } from "../types/styleRatioPlanDetail";
import { recalculateMaterialTypeRows } from "../utils/materialTableCalculations";

export function StyleRatioPlanDetailPage() {
  const { id = "1" } = useParams();
  const detail = useMemo(() => getStyleRatioPlanDetail(id), [id]);
  const [materialGroups, setMaterialGroups] = useState(() =>
    detail.materialGroups.map((group) => ({
      ...group,
      typeRows: recalculateMaterialTypeRows(
        group.typeRows.map((row) => ({ ...row, sizes: { ...row.sizes } })),
      ),
    })),
  );

  useEffect(() => {
    setMaterialGroups(
      detail.materialGroups.map((group) => ({
        ...group,
        typeRows: recalculateMaterialTypeRows(
          group.typeRows.map((row) => ({ ...row, sizes: { ...row.sizes } })),
        ),
      })),
    );
  }, [detail]);

  function handleGroupChange(groupNo: number, typeRows: MaterialTypeRow[]) {
    setMaterialGroups((prev) =>
      prev.map((group) =>
        group.no === groupNo ? { ...group, typeRows } : group,
      ),
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <StyleRatioPlanDetailChrome title={detail.title} />

      <main className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-6">
        <section className="flex flex-col gap-[19px]">
          <StyleRatioPlanDetailFilters
            poFilter={detail.poFilter}
            gmtColorFilter={detail.gmtColorFilter}
          />
          <StyleRatioPlanRatioTable rows={detail.ratioRows} />
        </section>

        <section className="flex flex-col gap-4">
          <StyleRatioPlanMaterialControlBar />
          <StyleRatioPlanMaterialTables
            groups={materialGroups}
            onGroupChange={handleGroupChange}
          />
        </section>
      </main>

      <StyleRatioPlanDetailFooter />
    </div>
  );
}
