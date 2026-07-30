import { OutsourcingHistoryFilterBar } from "../components/outsourcing/OutsourcingHistoryFilterBar";
import { OutsourcingHistoryTable } from "../components/outsourcing/OutsourcingHistoryTable";

export function OutsourcingHistoryPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <OutsourcingHistoryFilterBar />
      <OutsourcingHistoryTable />
    </main>
  );
}
