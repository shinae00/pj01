import { Link, useLocation, useNavigate } from "react-router-dom";
import { WorkspacePageTabs } from "../WorkspacePageTabs";
import type { ShipmentDetailData } from "../../types/shipmentDetail";

export function ShipmentDetailHeader({ detail }: { detail: ShipmentDetailData }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isMaterialOut = location.pathname.startsWith("/material-out/");
  const backTo =
    (location.state as { from?: string } | null)?.from ??
    (isMaterialOut ? "/material-out" : "/list-view");

  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />

      <div className="flex h-8 items-center border-b border-[#e3e9ef] bg-[#fafcff] px-5 py-1.5">
        <nav className="flex items-center gap-2 text-[12px] text-[#838c94]">
          <Link to={isMaterialOut ? "/material-out" : "/list-view"} className="hover:text-[#24232e]">
            {isMaterialOut ? "Material - OUT" : "Shipment"}
          </Link>
          <span>/</span>
          <span>Shipment Detail</span>
        </nav>
      </div>

      <div className="flex h-[52px] items-center gap-4 border-b border-[#e3e9ef] px-5 py-2">
        <button
          type="button"
          onClick={() => navigate(backTo)}
          className="flex items-center justify-center rounded-md border border-[#e3e9ef] bg-white p-1.5"
          aria-label="Go back"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M10 3L5 8L10 13"
              stroke="#69727a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <h1 className="text-[22px] font-bold text-[#24232e]">{detail.title}</h1>
        {detail.inWh && (
          <span className="rounded bg-[#e9f8f0] px-1.5 py-0.5 text-[13px] font-medium text-[#1eba66]">
            In-WH
          </span>
        )}
      </div>
    </header>
  );
}
