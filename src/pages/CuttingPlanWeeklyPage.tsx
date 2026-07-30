import { CuttingPlanFilterBar } from "../components/cuttingPlan/CuttingPlanFilterBar";
import { CuttingPlanTable } from "../components/cuttingPlan/CuttingPlanTable";

export function CuttingPlanWeeklyPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <CuttingPlanFilterBar />
      <CuttingPlanTable />
    </main>
  );
}
