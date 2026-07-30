import { FilterBar, KanbanBoard } from "../components/KanbanBoard";
import { kanbanColumns } from "../data/shipmentBoard";

export function ContainerInListView() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <FilterBar />
      <KanbanBoard columns={kanbanColumns} />
    </main>
  );
}
