import { materialOutColumns } from "../data/materialOutBoard";
import { OutFilterBar, OutKanbanBoard } from "../components/materialOut/OutKanbanBoard";

export function MaterialOutListView() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <OutFilterBar />
      <OutKanbanBoard columns={materialOutColumns} />
    </main>
  );
}
