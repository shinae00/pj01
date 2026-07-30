import { cuttingPlanDays, type CuttingPlanDayCell, type CuttingPlanWeeklyData } from "../types/cuttingPlan";

function figsDay(overrides?: Partial<CuttingPlanDayCell>): CuttingPlanDayCell {
  return {
    styleNo: "SO1234-001",
    color: "Black",
    size: "M,L",
    gmtQty: 1500,
    lineNo: "1,2",
    ...overrides,
  };
}

function figsWeek(outsourcingDays: Array<"Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat"> = []) {
  const days = {
    Mon: figsDay(),
    Tue: figsDay(),
    Wed: figsDay(),
    Thu: figsDay(),
    Fri: figsDay(),
    Sat: figsDay(),
  };
  for (const day of outsourcingDays) {
    days[day] = figsDay({ outsourcing: true });
  }
  return days;
}

/** Rows from Figma node "Cutting Plan  Weekly (Main)" 82:85816 */
export const cuttingPlanWeeklyData: CuttingPlanWeeklyData = {
  totalByDay: {
    Mon: { brand: 12, styleNo: 15, gmtQty: 10000 },
    Tue: { brand: 12, styleNo: 15, gmtQty: 10000 },
    Wed: { brand: 12, styleNo: 15, gmtQty: 10000 },
    Thu: { brand: 12, styleNo: 15, gmtQty: 10000 },
    Fri: { brand: 12, styleNo: 15, gmtQty: 10000 },
    Sat: { brand: 12, styleNo: 15, gmtQty: 10000 },
  },
  figsGroups: [
    { id: "figs-1", days: figsWeek(["Mon", "Wed"]) },
    { id: "figs-2", days: figsWeek(["Wed"]) },
    { id: "figs-3", days: figsWeek(["Thu"]) },
    { id: "figs-4", days: figsWeek(["Tue"]) },
  ],
};

export const cuttingPlanFactories = ["YIC Hanam", "YIC Bacninh", "YIC Hungyen"];
export const cuttingPlanSites = ["SITE A", "SITE B", "SITE C"];
export const cuttingPlanMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
export const cuttingPlanWeeks = ["Week 1", "Week 2", "Week 3", "Week 4"];

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
};

const PLANNING_YEAR = 2026;

function formatDatePart(date: Date, includeYear: boolean) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return includeYear ? `${year}.${month}.${day}` : `${month}.${day}`;
}

function getMonSatWeeksInMonth(year: number, monthIndex: number) {
  const weeks: Array<{ start: Date; end: Date }> = [];
  const cursor = new Date(year, monthIndex, 1);

  while (cursor.getMonth() === monthIndex) {
    if (cursor.getDay() === 1) {
      const start = new Date(cursor);
      const end = new Date(cursor);
      end.setDate(end.getDate() + 5);

      weeks.push({
        start,
        end: end.getMonth() === monthIndex ? end : new Date(year, monthIndex + 1, 0),
      });
      cursor.setDate(cursor.getDate() + 7);
    } else {
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  return weeks;
}

/** Informational Mon–Sat range for the selected month/week, e.g. (2026.01.26~01.31). */
export function getCuttingPlanWeekDateLabel(month: string, week: string) {
  const monthIndex = MONTH_INDEX[month];
  const weekIndex = cuttingPlanWeeks.indexOf(week);
  if (monthIndex == null || weekIndex === -1) return "";

  const weeks = getMonSatWeeksInMonth(PLANNING_YEAR, monthIndex);
  const range = weeks[weeks.length - 1 - weekIndex];
  if (!range) return "";

  const endIncludesYear =
    range.end.getFullYear() !== range.start.getFullYear() ||
    range.end.getMonth() !== range.start.getMonth();

  return `(${formatDatePart(range.start, true)}~${formatDatePart(range.end, endIncludesYear)})`;
}

export { cuttingPlanDays };
