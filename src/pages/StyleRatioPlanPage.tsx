import { StyleRatioPlanControlBar } from "../components/styleRatioPlan/StyleRatioPlanControlBar";
import { StyleRatioPlanTable } from "../components/styleRatioPlan/StyleRatioPlanTable";

export function StyleRatioPlanPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <StyleRatioPlanControlBar />
      <StyleRatioPlanTable />
    </main>
  );
}
