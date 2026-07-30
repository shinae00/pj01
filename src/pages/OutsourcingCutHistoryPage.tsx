import { OutsourcingHistoryFilterBar } from "../components/outsourcing/OutsourcingHistoryFilterBar";
import { OutsourcingHistoryTable } from "../components/outsourcing/OutsourcingHistoryTable";

/** Figma: OUTSOURCING IN/OUT HISTROY (CUT) — node 306:87273 */
export function OutsourcingCutHistoryPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <OutsourcingHistoryFilterBar />
      <OutsourcingHistoryTable variant="cut" />
    </main>
  );
}
