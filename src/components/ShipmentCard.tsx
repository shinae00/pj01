import { useNavigate } from "react-router-dom";
import { figmaAssets } from "../assets/figmaAssets";
import type { ShipmentCardData, TransportMode } from "../types/shipment";

const modeStyles: Record<
  TransportMode,
  { badge: string; dot: string; iconBg: string; text: string }
> = {
  sea: {
    badge: "bg-[#e3e6ff]",
    dot: figmaAssets.dotSea,
    iconBg: "bg-[#eef0ff]",
    text: "text-[#2c39b7]",
  },
  air: {
    badge: "bg-[#ffe3e6]",
    dot: figmaAssets.dotAir,
    iconBg: "bg-[#fff0f2]",
    text: "text-[#d64570]",
  },
  road: {
    badge: "bg-[#e4e8ec]",
    dot: figmaAssets.dotRoad,
    iconBg: "bg-[#f2f4f7]",
    text: "text-[#515961]",
  },
};

const modeIcons: Record<TransportMode, string> = {
  sea: figmaAssets.iconSea,
  air: figmaAssets.iconAir,
  road: figmaAssets.iconRoad,
};

export function ShipmentCard({ card }: { card: ShipmentCardData }) {
  const style = modeStyles[card.mode];
  const navigate = useNavigate();

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/shipment/${card.id}`, { state: { from: "/container-in" } })}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          navigate(`/shipment/${card.id}`, { state: { from: "/container-in" } });
        }
      }}
      className="flex w-full shrink-0 cursor-pointer flex-col gap-3 rounded-lg border border-[#e4e8ec] bg-white p-3.5 shadow-[0px_2px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0px_4px_8px_rgba(0,0,0,0.06)]"
    >
      <div className="flex w-full items-center justify-between">
        <div className={`flex items-center gap-1 rounded px-2 py-1 ${style.badge}`}>
          <img alt="" className="size-[5px] shrink-0" src={style.dot} />
          <span className={`text-[11px] font-bold leading-none ${style.text}`}>
            {card.modeLabel}
          </span>
        </div>
        <span className="text-[9px] font-bold tracking-[0.5px] text-[#8f9aa5]">
          {card.carrier}
        </span>
      </div>

      <div className="flex w-full items-center gap-2.5">
        <div
          className={`flex size-8 shrink-0 items-center justify-center rounded-md ${style.iconBg}`}
        >
          <img alt="" className="size-4" src={modeIcons[card.mode]} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-[#1e2229]">{card.containerNo}</p>
          {card.description && (
            <p className="text-[11px] text-[#8f9aa5]">{card.description}</p>
          )}
        </div>
      </div>

      <div className="flex w-full items-center justify-between py-1">
        <Metric label="CBM" value={String(card.cbm)} align="left" />
        <Metric label="ETD" value={card.etd} align="center" />
        <Metric label="ETA" value={card.eta} align="right" />
      </div>

      {card.actualInFty && (
        <div className="flex w-full items-center justify-between">
          <span className="text-[10px] uppercase text-[#8f9aa5]">ACTUAL IN FTY</span>
          <span className="text-[13px] font-bold text-[#5550ff]">{card.actualInFty}</span>
        </div>
      )}

      {card.freightNote && (
        <div className="flex w-full items-center justify-between border-t border-[#f0f2f5] pt-2">
          <span className="text-[10px] text-[#8f9aa5]">{card.freightNote.label}</span>
          <span className="flex items-center gap-1">
            <img alt="" className="size-3" src={figmaAssets.iconClock} />
            <span
              className={`text-[11px] font-bold ${
                card.freightNote.tone === "danger" ? "text-[#f65959]" : "text-[#5550ff]"
              }`}
            >
              {card.freightNote.date}
            </span>
          </span>
        </div>
      )}
    </article>
  );
}

function Metric({
  label,
  value,
  align,
}: {
  label: string;
  value: string;
  align: "left" | "center" | "right";
}) {
  return (
    <div
      className={`flex flex-col gap-0.5 ${
        align === "right" ? "items-end" : align === "center" ? "items-center" : "items-start"
      }`}
    >
      <span className="text-[10px] uppercase text-[#8f9aa5]">{label}</span>
      <span className="text-[13px] font-bold text-[#1e2229]">{value}</span>
    </div>
  );
}
