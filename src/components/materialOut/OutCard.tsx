import { useNavigate } from "react-router-dom";
import type { MaterialOutCard } from "../../types/materialOut";

const statusStyles = {
  requested: { iconBg: "bg-[#eeedff]" },
  ready: { iconBg: "bg-[#d1fae5]" },
  out: { iconBg: "bg-[#e3e9ef]" },
};

function BoxIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 6L9 3L15 6V12L9 15L3 12V6Z"
        stroke="#5550ff"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M9 3V15M3 6L15 12" stroke="#5550ff" strokeWidth="1.2" />
    </svg>
  );
}

export function OutCard({ card }: { card: MaterialOutCard }) {
  const navigate = useNavigate();
  const style = statusStyles[card.status];

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/material-out/${card.id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") navigate(`/material-out/${card.id}`);
      }}
      className="flex w-full cursor-pointer flex-col gap-3 rounded-xl border border-[#dae0e6] bg-white p-4 shadow-[0px_2px_4px_rgba(161,170,178,0.1)] transition-shadow hover:shadow-[0px_4px_8px_rgba(161,170,178,0.15)]"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${style.iconBg}`}
        >
          <BoxIcon />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold text-[#24232e]">{card.title}</p>
          <p className="truncate text-[12px] text-[#69727a]">{card.description}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex-1">
          <p className="text-[10px] font-medium text-[#a1aab2]">ITEM</p>
          <p className="text-[12px] font-bold text-[#24232e]">{card.itemCode}</p>
        </div>
        <div className="flex-1 text-right">
          <p className="text-[10px] font-medium text-[#a1aab2]">QTY</p>
          <p className="text-[12px] font-bold text-[#24232e]">{card.qty}</p>
        </div>
      </div>
    </article>
  );
}
