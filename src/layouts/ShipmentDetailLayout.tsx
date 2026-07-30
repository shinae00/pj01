import { Outlet } from "react-router-dom";
import { MonolisSidebar } from "../components/MonolisSidebar";

export function ShipmentDetailLayout() {
  return (
    <div className="flex h-screen bg-white font-['Pretendard',system-ui,sans-serif]">
      <MonolisSidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
}
