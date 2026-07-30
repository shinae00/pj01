import { useState } from "react";
import { useParams } from "react-router-dom";
import { FabricTrimTabs } from "../components/detail/FabricTrimTabs";
import { ParsingModal } from "../components/detail/ParsingModal";
import { QrDplList } from "../components/detail/QrDplList";
import { ShipmentDetailHeader } from "../components/detail/ShipmentDetailHeader";
import { ShipmentDetailPanel } from "../components/detail/ShipmentDetailPanel";
import { ShipmentPoList } from "../components/detail/ShipmentPoList";
import { getShipmentDetail, getShipmentPoList } from "../data/shipmentDetails";

export function ShipmentDetailPage() {
  const { id = "1" } = useParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [parsed, setParsed] = useState(false);

  const detail = getShipmentDetail(id);
  const poList = getShipmentPoList(id, parsed);

  return (
    <>
      <ShipmentDetailHeader detail={detail} />
      <FabricTrimTabs />

      <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-6 lg:flex-row lg:overflow-hidden">
        <ShipmentDetailPanel detail={detail} />

        <div className="flex min-w-0 flex-1 flex-col gap-8 overflow-y-auto">
          <ShipmentPoList
            data={poList}
            parsed={parsed}
            onParsingClick={() => setModalOpen(true)}
          />
          {parsed && <QrDplList />}
        </div>
      </main>

      <ParsingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onComplete={() => setParsed(true)}
      />
    </>
  );
}
