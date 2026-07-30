import {
  dailyOutputDate,
  dailyOutputPerItemRows,
  dailyOutputPerTableGroups,
} from "./dailyOutput";
import type { DailyOutputPerItemRow, DailyOutputPerTableRow } from "../types/dailyOutput";

function parseNum(value: string | undefined) {
  if (!value) return 0;
  return Number(String(value).replace(/,/g, "")) || 0;
}

function parseLeadingNumber(value: string | undefined) {
  if (!value) return 0;
  const match = String(value).replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export interface DailyOutputItemSummary {
  date: string;
  todayCut: number;
  orderQty: number;
  ttlCum: number;
  progressPct: number;
  bCedRemain: number;
  sewingGap: number;
}

export interface DailyOutputTableBar {
  tableNo: number;
  gmtQty: number;
  jobCount: number;
  sharePct: number;
}

export interface DailyOutputTableSummary {
  date: string;
  totalGmtQty: number;
  fabricUsedYd: number;
  avgCutTimeMin: number;
  activeTables: number;
  jobCount: number;
  tableBars: DailyOutputTableBar[];
}

/** Aggregate KPI metrics for Daily Output per Item summary band (Option A). */
export function getDailyOutputItemSummary(): DailyOutputItemSummary {
  const total = dailyOutputPerItemRows.find((row: DailyOutputPerItemRow) => row.kind === "total");
  const dataRows = dailyOutputPerItemRows.filter((row: DailyOutputPerItemRow) => row.kind === "data");

  const orderQty =
    parseNum(total?.orderQty) ||
    dataRows.reduce((sum: number, row: DailyOutputPerItemRow) => sum + parseNum(row.orderQty), 0);

  const parts = ["body", "lining", "hood", "pocketing"] as const;

  let todayCut = 0;
  let bCedRemain = 0;

  for (const partKey of parts) {
    const part = total?.[partKey];
    if (part) {
      todayCut += parseNum(part.today);
      bCedRemain += parseNum(part.bCed);
    }
  }

  const bodyCum = parseNum(total?.body?.ttlCum);
  const progressPct =
    orderQty > 0 ? Math.round((bodyCum / orderQty) * 100) : 0;

  const sewingToday = parseNum(total?.sewingToday);
  const sewingGap = sewingToday - todayCut;

  return {
    date: dailyOutputDate,
    todayCut,
    orderQty,
    ttlCum: bodyCum,
    progressPct,
    bCedRemain,
    sewingGap,
  };
}

/** Aggregate KPI metrics for Daily Output per Table summary band. */
export function getDailyOutputTableSummary(): DailyOutputTableSummary {
  const dataRows: DailyOutputPerTableRow[] = dailyOutputPerTableGroups.flatMap((group) =>
    group.rows.filter((row) => row.kind === "data"),
  );

  let totalGmtQty = 0;
  let fabricUsedYd = 0;
  let cutTimeSum = 0;
  let cutTimeCount = 0;

  for (const row of dataRows) {
    totalGmtQty += parseLeadingNumber(row.gmtQty);
    fabricUsedYd += parseLeadingNumber(row.fabricQty);
    const cutMin = parseLeadingNumber(row.cutTime);
    if (cutMin > 0) {
      cutTimeSum += cutMin;
      cutTimeCount += 1;
    }
  }

  const tableBarsRaw = dailyOutputPerTableGroups.map((group) => {
    const jobs = group.rows.filter((row) => row.kind === "data");
    const gmtQty = jobs.reduce((sum, row) => sum + parseLeadingNumber(row.gmtQty), 0);
    return {
      tableNo: group.tableNo,
      gmtQty,
      jobCount: jobs.length,
    };
  });

  const maxGmt = Math.max(...tableBarsRaw.map((t) => t.gmtQty), 1);
  const tableBars: DailyOutputTableBar[] = tableBarsRaw.map((t) => ({
    ...t,
    sharePct: Math.round((t.gmtQty / maxGmt) * 100),
  }));

  return {
    date: dailyOutputDate,
    totalGmtQty,
    fabricUsedYd: Math.round(fabricUsedYd),
    avgCutTimeMin: cutTimeCount > 0 ? Math.round(cutTimeSum / cutTimeCount) : 0,
    activeTables: tableBarsRaw.filter((t) => t.jobCount > 0).length,
    jobCount: dataRows.length,
    tableBars,
  };
}

export function formatSummaryQty(value: number) {
  return value.toLocaleString("en-US");
}

export function formatSummaryGap(value: number) {
  if (value > 0) return `+${value.toLocaleString("en-US")}`;
  return value.toLocaleString("en-US");
}
