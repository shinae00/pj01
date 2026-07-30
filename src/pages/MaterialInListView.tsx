import { ListFilterBar } from "../components/ListFilterBar";
import { ShipmentTable } from "../components/ShipmentTable";

export function MaterialInListView() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-6 py-6">
      <ListFilterBar />
      <ShipmentTable />
    </main>
  );
}
