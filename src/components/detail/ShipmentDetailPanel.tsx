import type { ShipmentDetailData } from "../../types/shipmentDetail";

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[12px] text-[#838c94]">{label}</span>
      <span className="text-[14px] font-semibold text-[#24232e]">{value}</span>
    </div>
  );
}

function FileChip({ name }: { name: string }) {
  return (
    <span className="inline-flex rounded-md border border-[#e3e9ef] bg-[#f5f8fc] px-2 py-1.5 text-[12px] font-medium text-[#69727a]">
      {name}
    </span>
  );
}

export function ShipmentDetailPanel({ detail }: { detail: ShipmentDetailData }) {
  return (
    <aside className="w-[340px] shrink-0 overflow-y-auto rounded-lg border border-[#e3e9ef] bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#24232e]">Shipment Detail</h2>
        <div className="flex items-center gap-2 rounded-full border border-[#e3e9ef] bg-[#f5f8fc] py-1 pl-6 pr-1.5">
          <span className="text-[10px] font-medium text-[#838c94]">View</span>
          <span className="size-7 rounded-full bg-white shadow-sm" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <DetailField label="Shipment Title" value={detail.title} />
        <DetailField label="Ship Mode" value={detail.shipMode} />
        <DetailField label="Container No. / Tracking No." value={detail.containerNo} />
        {detail.sealNo && <DetailField label="Seal No." value={detail.sealNo} />}
        {detail.blNo && <DetailField label="B/L No." value={detail.blNo} />}
        <DetailField label="Container Type" value={detail.containerType} />
        <div className="flex flex-col gap-1">
          <span className="text-[12px] text-[#838c94]">Consignee</span>
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold text-[#24232e]">{detail.consignee}</span>
            {detail.consigneeExtra != null && (
              <span className="rounded-full bg-[#ebf1f7] px-1.5 py-0.5 text-[10px] font-medium text-[#838c94]">
                +{detail.consigneeExtra}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-4 text-[12px] font-bold text-[#a1aab2]">Route</p>
        <div className="flex gap-3">
          <div className="flex-1 rounded-lg bg-[#fafcff] p-3">
            <p className="text-[10px] font-medium text-black">Port(Departure)</p>
            <p className="mt-2 text-[16px] font-bold text-[#24232e]">{detail.portDep}</p>
            <p className="text-[12px] text-[#838c94]">{detail.portDepDate}</p>
          </div>
          <div className="flex-1 rounded-lg bg-[#eeedff] p-3">
            <p className="text-[10px] font-medium text-black">Port(Arrival)</p>
            <p className="mt-2 text-[16px] font-bold text-[#24232e]">{detail.portArr}</p>
            <p className="text-[12px] text-[#838c94]">{detail.portArrDate}</p>
          </div>
        </div>
      </div>

      {detail.actualInFtyDate && (
        <div className="mt-6">
          <p className="mb-2 text-[12px] font-bold text-[#a1aab2]">Actual In F&apos;TY Date</p>
          <p className="text-[14px] font-semibold text-[#24232e]">{detail.actualInFtyDate}</p>
        </div>
      )}

      <div className="mt-6">
        <p className="mb-2 text-[12px] font-bold text-[#a1aab2]">B/L Attachment</p>
        <div className="flex flex-wrap gap-2">
          {detail.blAttachments.map((file, i) => (
            <FileChip key={`${file}-${i}`} name={file} />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-2 text-[12px] font-bold text-[#a1aab2]">Shipping Document</p>
        <div className="flex flex-wrap gap-2">
          {detail.shippingDocuments.map((file, i) => (
            <FileChip key={`${file}-${i}`} name={file} />
          ))}
        </div>
      </div>

      {detail.remark && (
        <div className="mt-6">
          <p className="mb-2 text-[12px] font-bold text-[#a1aab2]">Remark</p>
          <p className="text-[13px] leading-relaxed text-[#69727a]">{detail.remark}</p>
        </div>
      )}
    </aside>
  );
}
