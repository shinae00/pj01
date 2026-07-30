import { Outlet } from "react-router-dom";
import { MaterialOutPageChrome } from "../components/MaterialOutPageChrome";
import { MonolisSidebar } from "../components/MonolisSidebar";

export function MaterialOutLayout() {
  return (
    <div className="flex min-h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <MaterialOutPageChrome />
        <Outlet />
      </div>
    </div>
  );
}
