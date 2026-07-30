import { DailyOutputControlBar } from "../components/dailyOutput/DailyOutputControlBar";
import { DailyOutputPerItemTable } from "../components/dailyOutput/DailyOutputPerItemTable";
import { DailyOutputSummaryBand } from "../components/dailyOutput/DailyOutputSummaryBand";

export function DailyOutputPerItemPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <DailyOutputControlBar />
      <DailyOutputSummaryBand />
      <DailyOutputPerItemTable />
    </main>
  );
}