import type {
  DailyOutputPartMetrics,
  DailyOutputPerItemRow,
  DailyOutputTableGroup,
} from "../types/dailyOutput";

export const dailyOutputTotalStyles = 47;
export const dailyOutputDate = "2026.07.18";
export const dailyOutputReportDate = "2025.09.30";

const zeroPart = (): DailyOutputPartMetrics => ({ today: "00", ttlCum: "00", bCed: "00" });

const part = (today: string, ttlCum: string, bCed: string): DailyOutputPartMetrics => ({
  today,
  ttlCum,
  bCed,
});

interface SizeRowSeed {
  size: string;
  orderQty: number;
  body: DailyOutputPartMetrics;
  lining?: DailyOutputPartMetrics;
  hood?: DailyOutputPartMetrics;
  pocketing?: DailyOutputPartMetrics;
  lineNo: string;
  sewingToday: string;
  sewingTtlCum: string;
  sewingReturn: string;
  sewingBCed: string;
  sewingBCedDanger?: boolean;
}

interface ItemGroupSeed {
  key: string;
  season: string;
  brand: string;
  style: string;
  sopo: string;
  color: string;
  sizes: SizeRowSeed[];
}

function sumParts(rows: SizeRowSeed[], key: "body" | "lining" | "hood" | "pocketing"): DailyOutputPartMetrics {
  let today = 0;
  let ttlCum = 0;
  let bCed = 0;
  for (const row of rows) {
    const p = row[key];
    if (!p) continue;
    today += Number(p.today) || 0;
    ttlCum += Number(p.ttlCum) || 0;
    bCed += Number(p.bCed) || 0;
  }
  return part(String(today), String(ttlCum), String(bCed));
}

function buildGroup(seed: ItemGroupSeed): DailyOutputPerItemRow[] {
  const dataRows = seed.sizes.map((row, i) => ({
    id: `item-${seed.key}-${i + 1}`,
    kind: "data" as const,
    showGmtInfo: i === 0,
    season: i === 0 ? seed.season : undefined,
    brand: i === 0 ? seed.brand : undefined,
    style: i === 0 ? seed.style : undefined,
    sopo: i === 0 ? seed.sopo : undefined,
    color: i === 0 ? seed.color : undefined,
    size: row.size,
    orderQty: String(row.orderQty),
    body: row.body,
    lining: row.lining ?? zeroPart(),
    hood: row.hood ?? zeroPart(),
    pocketing: row.pocketing ?? zeroPart(),
    lineNo: row.lineNo,
    sewingToday: row.sewingToday,
    sewingTtlCum: row.sewingTtlCum,
    sewingReturn: row.sewingReturn,
    sewingBCed: row.sewingBCed,
    sewingBCedDanger: row.sewingBCedDanger,
  }));

  const orderQtyTotal = seed.sizes.reduce((sum, row) => sum + row.orderQty, 0);
  const sewingTodayTotal = seed.sizes.reduce((sum, row) => sum + (Number(row.sewingToday) || 0), 0);
  const sewingTtlCumTotal = seed.sizes.reduce((sum, row) => sum + (Number(row.sewingTtlCum) || 0), 0);
  const sewingReturnTotal = seed.sizes.reduce((sum, row) => sum + (Number(row.sewingReturn) || 0), 0);
  const sewingBCedTotal = sewingTtlCumTotal - orderQtyTotal;

  const subtotal: DailyOutputPerItemRow = {
    id: `item-${seed.key}-sub`,
    kind: "subtotal",
    orderQty: String(orderQtyTotal),
    body: sumParts(seed.sizes, "body"),
    lining: sumParts(seed.sizes, "lining"),
    hood: sumParts(seed.sizes, "hood"),
    pocketing: sumParts(seed.sizes, "pocketing"),
    lineNo: "-",
    sewingToday: String(sewingTodayTotal),
    sewingTtlCum: String(sewingTtlCumTotal),
    sewingReturn: String(sewingReturnTotal),
    sewingBCed: String(sewingBCedTotal),
    sewingBCedDanger: sewingBCedTotal <= -8,
  };

  return [...dataRows, subtotal];
}

const groupSeeds: ItemGroupSeed[] = [
  {
    key: "a",
    season: "FW26",
    brand: "Figs",
    style: "1000362-001",
    sopo: "PO-123456",
    color: "Black",
    sizes: [
      { size: "XXS", orderQty: 20, body: part("20", "20", "0"), lining: part("11", "11", "0"), lineNo: "1", sewingToday: "10", sewingTtlCum: "18", sewingReturn: "0", sewingBCed: "-2" },
      { size: "XS", orderQty: 35, body: part("18", "35", "0"), lining: part("10", "19", "0"), lineNo: "1", sewingToday: "15", sewingTtlCum: "30", sewingReturn: "0", sewingBCed: "-5" },
      { size: "S", orderQty: 60, body: part("32", "58", "2"), lining: part("18", "32", "1"), lineNo: "1", sewingToday: "20", sewingTtlCum: "50", sewingReturn: "1", sewingBCed: "-10", sewingBCedDanger: true },
      { size: "M", orderQty: 90, body: part("45", "82", "8"), lining: part("25", "45", "4"), lineNo: "2", sewingToday: "22", sewingTtlCum: "70", sewingReturn: "0", sewingBCed: "-20", sewingBCedDanger: true },
      { size: "L", orderQty: 90, body: part("40", "78", "12"), lining: part("22", "43", "7"), lineNo: "2", sewingToday: "24", sewingTtlCum: "68", sewingReturn: "0", sewingBCed: "-22", sewingBCedDanger: true },
      { size: "XL", orderQty: 55, body: part("25", "48", "7"), lining: part("14", "26", "4"), lineNo: "3", sewingToday: "18", sewingTtlCum: "42", sewingReturn: "0", sewingBCed: "-13", sewingBCedDanger: true },
      { size: "XXL", orderQty: 25, body: part("12", "20", "5"), lining: part("7", "11", "3"), lineNo: "3", sewingToday: "8", sewingTtlCum: "18", sewingReturn: "0", sewingBCed: "-7" },
    ],
  },
  {
    key: "b",
    season: "FW26",
    brand: "Figs",
    style: "1000455-002",
    sopo: "PO-123478",
    color: "White",
    sizes: [
      { size: "XXS", orderQty: 15, body: part("15", "15", "0"), lineNo: "1", sewingToday: "8", sewingTtlCum: "15", sewingReturn: "0", sewingBCed: "0" },
      { size: "XS", orderQty: 28, body: part("20", "28", "0"), lineNo: "1", sewingToday: "12", sewingTtlCum: "26", sewingReturn: "0", sewingBCed: "-2" },
      { size: "S", orderQty: 48, body: part("30", "48", "0"), lineNo: "1", sewingToday: "18", sewingTtlCum: "44", sewingReturn: "1", sewingBCed: "-4" },
      { size: "M", orderQty: 70, body: part("38", "66", "4"), lineNo: "4", sewingToday: "20", sewingTtlCum: "58", sewingReturn: "0", sewingBCed: "-12", sewingBCedDanger: true },
      { size: "L", orderQty: 70, body: part("35", "62", "8"), lineNo: "4", sewingToday: "19", sewingTtlCum: "55", sewingReturn: "0", sewingBCed: "-15", sewingBCedDanger: true },
      { size: "XL", orderQty: 42, body: part("22", "36", "6"), lineNo: "4", sewingToday: "14", sewingTtlCum: "32", sewingReturn: "0", sewingBCed: "-10", sewingBCedDanger: true },
      { size: "XXL", orderQty: 18, body: part("10", "18", "0"), lineNo: "4", sewingToday: "6", sewingTtlCum: "16", sewingReturn: "0", sewingBCed: "-2" },
    ],
  },
  {
    key: "c",
    season: "SS26",
    brand: "Nike",
    style: "NK-8821-A",
    sopo: "PO-778820",
    color: "Navy",
    sizes: [
      { size: "XXS", orderQty: 10, body: part("10", "10", "0"), hood: part("10", "10", "0"), lineNo: "2", sewingToday: "6", sewingTtlCum: "10", sewingReturn: "0", sewingBCed: "0" },
      { size: "XS", orderQty: 22, body: part("18", "22", "0"), hood: part("18", "22", "0"), lineNo: "2", sewingToday: "10", sewingTtlCum: "20", sewingReturn: "0", sewingBCed: "-2" },
      { size: "S", orderQty: 40, body: part("28", "40", "0"), hood: part("28", "40", "0"), lineNo: "2", sewingToday: "16", sewingTtlCum: "36", sewingReturn: "0", sewingBCed: "-4" },
      { size: "M", orderQty: 58, body: part("34", "54", "4"), hood: part("34", "54", "4"), lineNo: "5", sewingToday: "18", sewingTtlCum: "48", sewingReturn: "1", sewingBCed: "-10", sewingBCedDanger: true },
      { size: "L", orderQty: 58, body: part("32", "50", "8"), hood: part("32", "50", "8"), lineNo: "5", sewingToday: "17", sewingTtlCum: "44", sewingReturn: "0", sewingBCed: "-14", sewingBCedDanger: true },
      { size: "XL", orderQty: 34, body: part("20", "30", "4"), hood: part("20", "30", "4"), lineNo: "5", sewingToday: "12", sewingTtlCum: "26", sewingReturn: "0", sewingBCed: "-8", sewingBCedDanger: true },
      { size: "XXL", orderQty: 14, body: part("9", "14", "0"), hood: part("9", "14", "0"), lineNo: "5", sewingToday: "5", sewingTtlCum: "12", sewingReturn: "0", sewingBCed: "-2" },
    ],
  },
];

const itemGroups = groupSeeds.map(buildGroup);
const allDataAndSubtotalRows = itemGroups.flat();

const grandOrderQty = groupSeeds.reduce(
  (sum, seed) => sum + seed.sizes.reduce((s, row) => s + row.orderQty, 0),
  0,
);
const grandTotalRow: DailyOutputPerItemRow = {
  id: "item-total",
  kind: "total",
  orderQty: String(grandOrderQty),
  body: sumParts(groupSeeds.flatMap((seed) => seed.sizes), "body"),
  lining: sumParts(groupSeeds.flatMap((seed) => seed.sizes), "lining"),
  hood: sumParts(groupSeeds.flatMap((seed) => seed.sizes), "hood"),
  pocketing: sumParts(groupSeeds.flatMap((seed) => seed.sizes), "pocketing"),
  lineNo: "-",
  sewingToday: String(
    groupSeeds.flatMap((seed) => seed.sizes).reduce((s, row) => s + (Number(row.sewingToday) || 0), 0),
  ),
  sewingTtlCum: String(
    groupSeeds.flatMap((seed) => seed.sizes).reduce((s, row) => s + (Number(row.sewingTtlCum) || 0), 0),
  ),
  sewingReturn: String(
    groupSeeds.flatMap((seed) => seed.sizes).reduce((s, row) => s + (Number(row.sewingReturn) || 0), 0),
  ),
  sewingBCed: String(
    groupSeeds.flatMap((seed) => seed.sizes).reduce((s, row) => s + (Number(row.sewingTtlCum) || 0), 0) -
      grandOrderQty,
  ),
  sewingBCedDanger: true,
};

export const dailyOutputPerItemRows: DailyOutputPerItemRow[] = [
  ...allDataAndSubtotalRows,
  grandTotalRow,
];

const tableDataRow = (
  id: string,
  seq: string,
  brand: string,
  style: string,
  color: string,
  part: string,
  sizes: [string, string, string, string, string, string, string, string],
  layerQty: string,
  gmtQty: string,
  markerLength: string,
  fabricQty: string,
  cutTime: string,
  remark = "-",
) => ({
  id,
  kind: "data" as const,
  seq,
  brand,
  style,
  color,
  part,
  sizes: {
    xs: sizes[0],
    s: sizes[1],
    m: sizes[2],
    l: sizes[3],
    xl: sizes[4],
    xxl: sizes[5],
    xxxl: sizes[6],
    ttl: sizes[7],
  },
  layerQty,
  gmtQty,
  markerLength,
  fabricQty,
  cutTime,
  remark,
});

const tableTotalRow = (
  id: string,
  sizes: [string, string, string, string, string, string, string, string],
  layerQty: string,
  gmtQty: string,
  markerLength: string,
  fabricQty: string,
  cutTime: string,
  remark: string,
) => ({
  id,
  kind: "total" as const,
  sizes: {
    xs: sizes[0],
    s: sizes[1],
    m: sizes[2],
    l: sizes[3],
    xl: sizes[4],
    xxl: sizes[5],
    xxxl: sizes[6],
    ttl: sizes[7],
  },
  layerQty,
  gmtQty,
  markerLength,
  fabricQty,
  cutTime,
  remark,
});

export const dailyOutputPerTableGroups: DailyOutputTableGroup[] = [
  {
    tableNo: 1,
    rows: [
      tableDataRow("t1-1", "1", "Figs", "1000362-001", "BLACK", "Body", ["-", "-", "1", "3", "3", "2", "1", "10"], "58", "580pc", "8.92yd", "518 yd", "25 M"),
      tableDataRow("t1-2", "2", "Figs", "1000362-002", "White", "Body", ["-", "-", "-", "-", "3", "-", "-", "4"], "58", "580pc", "8.92yd", "518 yd", "25 M"),
      tableDataRow("t1-3", "3", "Figs", "1000362-003", "NAVY", "Body", ["-", "1", "2", "1", "-", "1", "-", "5"], "42", "420pc", "7.10yd", "298 yd", "18 M"),
      tableDataRow("t1-4", "4", "Figs", "1000362-004", "GREY", "Lining", ["-", "-", "-", "2", "1", "-", "-", "3"], "35", "105pc", "4.50yd", "47 yd", "12 M"),
      tableDataRow("t1-5", "5", "Nike", "NK-8821-A", "NAVY", "Body", ["-", "1", "2", "3", "3", "2", "1", "12"], "72", "864pc", "10.20yd", "881 yd", "28 M"),
      tableDataRow("t1-6", "6", "Nike", "NK-8821-B", "WHITE", "Body", ["1", "-", "1", "2", "2", "1", "-", "7"], "48", "336pc", "6.80yd", "228 yd", "16 M"),
      tableDataRow("t1-7", "7", "Nike", "NK-8821-C", "BLACK", "Hood", ["-", "-", "1", "1", "1", "-", "-", "3"], "35", "105pc", "4.80yd", "84 yd", "12 M"),
      tableDataRow("t1-8", "8", "Adidas", "AD-4412", "WHITE", "Body", ["-", "-", "2", "4", "4", "3", "2", "15"], "60", "900pc", "9.50yd", "855 yd", "30 M"),
      tableDataRow("t1-9", "9", "Adidas", "AD-4413", "RED", "Pocketing", ["-", "-", "1", "1", "1", "1", "-", "4"], "30", "120pc", "3.60yd", "43 yd", "10 M"),
      tableDataRow("t1-10", "10", "Figs", "1000455-003", "GREY", "Body", ["1", "1", "2", "2", "2", "1", "1", "10"], "55", "550pc", "8.40yd", "462 yd", "22 M"),
      tableTotalRow("t1-total", ["30", "26", "20", "00", "00", "00", "00", "00"], "00", "00", "15", "00", "1", "15"),
    ],
  },
  {
    tableNo: 2,
    rows: [
      tableDataRow("t2-1", "1", "Figs", "1000455-004", "BLACK", "Body", ["-", "-", "2", "3", "3", "2", "1", "11"], "52", "572pc", "8.60yd", "492 yd", "24 M"),
      tableDataRow("t2-2", "2", "Figs", "1000455-005", "BLUE", "Lining", ["-", "-", "-", "1", "2", "1", "-", "4"], "38", "152pc", "5.20yd", "79 yd", "14 M"),
      tableDataRow("t2-3", "3", "Nike", "NK-9900", "GREEN", "Body", ["1", "2", "2", "3", "2", "1", "1", "12"], "68", "816pc", "9.80yd", "799 yd", "26 M"),
      tableDataRow("t2-4", "4", "Nike", "NK-9901", "NAVY", "Hood", ["-", "-", "1", "1", "-", "1", "-", "3"], "32", "96pc", "4.20yd", "40 yd", "11 M"),
      tableDataRow("t2-5", "5", "Adidas", "AD-5500", "WHITE", "Body", ["-", "1", "3", "4", "3", "2", "1", "14"], "62", "868pc", "9.30yd", "807 yd", "28 M"),
      tableDataRow("t2-6", "6", "Adidas", "AD-5501", "GREY", "Pocketing", ["-", "-", "1", "1", "1", "-", "-", "3"], "28", "84pc", "3.40yd", "29 yd", "9 M"),
      tableDataRow("t2-7", "7", "Figs", "1000555-001", "RED", "Body", ["-", "-", "1", "2", "2", "2", "1", "8"], "45", "360pc", "7.50yd", "270 yd", "20 M"),
      tableDataRow("t2-8", "8", "Figs", "1000555-002", "WHITE", "Body", ["1", "-", "2", "2", "1", "1", "-", "7"], "40", "280pc", "6.90yd", "193 yd", "17 M"),
      tableDataRow("t2-9", "9", "Nike", "NK-7700", "BLACK", "Body", ["-", "-", "-", "2", "3", "2", "1", "8"], "50", "400pc", "8.10yd", "324 yd", "21 M"),
      tableDataRow("t2-10", "10", "Adidas", "AD-6600", "NAVY", "Lining", ["-", "-", "-", "1", "1", "1", "-", "3"], "33", "99pc", "4.90yd", "49 yd", "13 M"),
      tableTotalRow("t2-total", ["28", "24", "18", "00", "00", "00", "00", "00"], "00", "00", "12", "00", "1", "12"),
    ],
  },
];
