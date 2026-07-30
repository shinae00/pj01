import { Link, useNavigate } from "react-router-dom";
import { WorkspacePageTabs } from "../WorkspacePageTabs";

export function StyleRatioPlanDetailChrome({ title }: { title: string }) {
  const navigate = useNavigate();

  return (
    <header className="shrink-0 border-b border-[#e3e9ef] bg-white">
      <WorkspacePageTabs />

      <div className="flex h-8 items-center border-b border-[#e3e9ef] bg-[#fafcff] px-5 py-1.5">
        <nav className="flex items-center gap-2 text-[12px] text-[#838c94]">
          <span>Spreading &amp; Cutting</span>
          <span>/</span>
          <Link to="/cutting-plan/ratio" className="hover:text-[#24232e]">
            Style Ratio Plan
          </Link>
        </nav>
      </div>

      <div className="flex h-[52px] items-center gap-4 border-b border-[#e3e9ef] px-5 py-2">
        <button
          type="button"
          onClick={() => navigate("/cutting-plan/ratio")}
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
        <h1 className="text-[22px] font-bold text-[#24232e]">{title}</h1>
      </div>
    </header>
  );
}
