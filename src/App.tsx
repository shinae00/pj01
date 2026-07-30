import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CuttingPlanLayout } from "./layouts/CuttingPlanLayout";
import { MaterialInLayout } from "./layouts/MaterialInLayout";
import { MaterialOutLayout } from "./layouts/MaterialOutLayout";
import { OutsourcingCutLayout } from "./layouts/OutsourcingCutLayout";
import { OutsourcingLayout } from "./layouts/OutsourcingLayout";
import { ShipmentDetailLayout } from "./layouts/ShipmentDetailLayout";
import { DailyOutputLayout } from "./layouts/DailyOutputLayout";
import { StyleRatioPlanLayout } from "./layouts/StyleRatioPlanLayout";
import { StyleRatioPlanDetailPage } from "./pages/StyleRatioPlanDetailPage";
import { StyleRatioPlanPage } from "./pages/StyleRatioPlanPage";
import { DailyOutputPerItemPage } from "./pages/DailyOutputPerItemPage";
import { DailyOutputPerTablePage } from "./pages/DailyOutputPerTablePage";
import { TableAllocationPage } from "./pages/TableAllocationPage";
import { ContainerInListView } from "./pages/ContainerInListView";
import { CuttingPlanWeeklyPage } from "./pages/CuttingPlanWeeklyPage";
import { MaterialInListView } from "./pages/MaterialInListView";
import { MaterialOutDetailPage } from "./pages/MaterialOutDetailPage";
import { MaterialOutListView } from "./pages/MaterialOutListView";
import { OutsourcingCutHistoryPage } from "./pages/OutsourcingCutHistoryPage";
import { OutsourcingHistoryPage } from "./pages/OutsourcingHistoryPage";
import { ShipmentDetailPage } from "./pages/ShipmentDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MaterialInLayout />}>
          <Route index element={<Navigate to="/container-in" replace />} />
          <Route path="/container-in" element={<ContainerInListView />} />
          <Route path="/list-view" element={<MaterialInListView />} />
        </Route>

        <Route element={<MaterialOutLayout />}>
          <Route path="/material-out" element={<MaterialOutListView />} />
        </Route>

        <Route element={<OutsourcingLayout />}>
          <Route path="/outsourcing" element={<OutsourcingHistoryPage />} />
        </Route>

        <Route element={<OutsourcingCutLayout />}>
          <Route path="/cutting-plan/outsourcing" element={<OutsourcingCutHistoryPage />} />
        </Route>

        <Route element={<CuttingPlanLayout />}>
          <Route path="/cutting-plan/weekly" element={<CuttingPlanWeeklyPage />} />
        </Route>

        <Route element={<StyleRatioPlanLayout />}>
          <Route path="/cutting-plan/ratio" element={<StyleRatioPlanPage />} />
          <Route path="/cutting-plan/ratio/allocation" element={<TableAllocationPage />} />
          <Route path="/cutting-plan/ratio/:id" element={<StyleRatioPlanDetailPage />} />
        </Route>

        <Route element={<DailyOutputLayout />}>
          <Route
            path="/cutting-plan/daily-output"
            element={<Navigate to="/cutting-plan/daily-output/item" replace />}
          />
          <Route path="/cutting-plan/daily-output/item" element={<DailyOutputPerItemPage />} />
          <Route path="/cutting-plan/daily-output/table" element={<DailyOutputPerTablePage />} />
        </Route>

        <Route element={<ShipmentDetailLayout />}>
          <Route path="/shipment/:id" element={<ShipmentDetailPage />} />
        </Route>

        <Route element={<ShipmentDetailLayout />}>
          <Route path="/material-out/:id" element={<MaterialOutDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
