export const cuttingPlanDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export type CuttingPlanDay = (typeof cuttingPlanDays)[number];

export interface CuttingPlanTotalRow {
  brand: number;
  styleNo: number;
  gmtQty: number;
}

export interface CuttingPlanDayCell {
  styleNo: string;
  outsourcing?: boolean;
  color: string;
  size: string;
  gmtQty: number;
  lineNo: string;
}

export interface CuttingPlanFigsGroup {
  id: string;
  days: Record<CuttingPlanDay, CuttingPlanDayCell>;
}

export interface CuttingPlanWeeklyData {
  totalByDay: Record<CuttingPlanDay, CuttingPlanTotalRow>;
  figsGroups: CuttingPlanFigsGroup[];
}
