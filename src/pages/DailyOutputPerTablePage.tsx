import { DailyOutputControlBar } from "../components/dailyOutput/DailyOutputControlBar";
import { DailyOutputPerTableTable } from "../components/dailyOutput/DailyOutputPerTableTable";
import { DailyOutputTableSummaryBand } from "../components/dailyOutput/DailyOutputTableSummaryBand";

export function DailyOutputPerTablePage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <DailyOutputControlBar />
      <DailyOutputTableSummaryBand />
      <DailyOutputPerTableTable />
    </main>
  );
}