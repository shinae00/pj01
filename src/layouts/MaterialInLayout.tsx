import { Outlet } from "react-router-dom";
import { MonolisSidebar } from "../components/MonolisSidebar";
import { PageChrome } from "../components/PageChrome";

export function MaterialInLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <PageChrome />
        <Outlet />
      </div>
    </div>
  );
}
