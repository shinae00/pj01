import { useParams } from "react-router-dom";
import { MaterialOutPageChrome } from "../components/MaterialOutPageChrome";
import { MaterialOutDetailContent } from "../components/materialOut/MaterialOutDetailTables";
import { getMaterialOutDetail } from "../data/materialOutBoard";

export function MaterialOutDetailPage() {
  const { id = "1" } = useParams();
  const detail = getMaterialOutDetail(id);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <MaterialOutPageChrome />
      <MaterialOutDetailContent
        site={detail.site}
        plannedCutDate={detail.plannedCutDate}
        garments={detail.garments}
        materials={detail.materials}
        styleCount={detail.styleCount}
        buyerPoCount={detail.buyerPoCount}
        materialItemCount={detail.materialItemCount}
      />
    </div>
  );
}
