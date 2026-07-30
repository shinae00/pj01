import { useState } from "react";
import { AssignModal } from "../components/tableAllocation/AssignModal";
import { TableAllocationControlBar } from "../components/tableAllocation/TableAllocationControlBar";
import { TableAllocationGrid } from "../components/tableAllocation/TableAllocationGrid";

export function TableAllocationPage() {
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  return (
    <>
      <main className="flex flex-1 flex-col gap-4 px-6 py-6">
        <TableAllocationControlBar onAddClick={() => setAssignModalOpen(true)} />
        <TableAllocationGrid onAddClick={() => setAssignModalOpen(true)} />
      </main>

      <AssignModal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        onApply={() => undefined}
      />
    </>
  );
}
