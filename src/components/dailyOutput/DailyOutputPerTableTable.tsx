import { dailyOutputPerTableGroups } from "../../data/dailyOutput";
import type { DailyOutputPerTableRow } from "../../types/dailyOutput";

const thBase =
  "border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 text-left text-[14px] font-bold text-[#24232e] align-middle";
const tdBase =
  "border-r border-b border-[#ebf1f7] bg-white px-3 py-2 text-[14px] font-medium text-[#24232e] align-middle";
const tdTotal =
  "border-r border-b border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2 text-[14px] font-medium text-[#24232e] align-middle";

const sizeKeys = ["xs", "s", "m", "l", "xl", "xxl", "xxxl", "ttl"] as const;
const sizeLabels = ["XS", "S", "M", "L", "XL", "XXL", "XXXL", "TTL"];

function DataRow({ row }: { row: DailyOutputPerTableRow }) {
  if (!row.sizes) return null;

  return (
    <tr>
      <td className={tdBase}>{row.seq}</td>
      <td className={tdBase}>{row.brand}</td>
      <td className={tdBase}>{row.style}</td>
      <td className={tdBase}>{row.color}</td>
      <td className={`${tdBase} border-r-2 border-r-[#e3e9ef]`}>{row.part}</td>
      <td className="border-b border-[#ebf1f7] bg-white p-0" />
      {sizeKeys.map((key, idx) => (
        <td
          key={key}
          className={`${tdBase} text-center ${
            idx === sizeKeys.length - 1 ? "border-r-2 border-r-[#e3e9ef]" : ""
          }`}
        >
          {row.sizes![key]}
        </td>
      ))}
      <td className="border-b border-[#ebf1f7] bg-white p-0" />
      <td className={`${tdBase} text-center`}>{row.layerQty}</td>
      <td className={tdBase}>{row.gmtQty}</td>
      <td className={tdBase}>{row.markerLength}</td>
      <td className={tdBase}>{row.fabricQty}</td>
      <td className={tdBase}>{row.cutTime}</td>
      <td className={`${tdBase} border-r-0`}>{row.remark}</td>
    </tr>
  );
}

function TotalRow({ row }: { row: DailyOutputPerTableRow }) {
  if (!row.sizes) return null;

  return (
    <tr>
      <td className={tdTotal} />
      <td className={tdTotal} />
      <td className={tdTotal} />
      <td className={tdTotal} />
      <td className={`${tdTotal} border-r-2 border-r-[#e3e9ef] text-right`}>
        <span className="text-[15px] font-semibold">Total</span>
      </td>
      <td className="border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
      {sizeKeys.map((key, idx) => (
        <td
          key={key}
          className={`${tdTotal} text-center ${
            idx === sizeKeys.length - 1 ? "border-r-2 border-r-[#e3e9ef]" : ""
          }`}
        >
          {row.sizes![key]}
        </td>
      ))}
      <td className="border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
      <td className={`${tdTotal} text-center`}>{row.layerQty}</td>
      <td className={tdTotal}>{row.gmtQty}</td>
      <td className={tdTotal}>{row.markerLength}</td>
      <td className={tdTotal}>{row.fabricQty}</td>
      <td className={tdTotal}>{row.cutTime}</td>
      <td className={`${tdTotal} border-r-0`}>{row.remark}</td>
    </tr>
  );
}

function TableSection({ tableNo, rows }: { tableNo: number; rows: DailyOutputPerTableRow[] }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="px-0.5 text-[16px] font-bold text-[#24232e]">Table no. {tableNo}</h3>

      <div className="overflow-x-auto rounded-lg border border-[#e3e9ef]">
        <table className="min-w-[1645px] w-full table-fixed border-collapse">
          <colgroup>
            <col style={{ width: 54 }} />
            <col style={{ width: 96 }} />
            <col style={{ width: 114 }} />
            <col style={{ width: 87 }} />
            <col style={{ width: 88 }} />
            <col style={{ width: 8 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 64 }} />
            <col style={{ width: 66 }} />
            <col style={{ width: 65 }} />
            <col style={{ width: 8 }} />
            <col style={{ width: 104 }} />
            <col style={{ width: 104 }} />
            <col style={{ width: 114 }} />
            <col style={{ width: 104 }} />
            <col style={{ width: 76 }} />
            <col style={{ width: 175 }} />
          </colgroup>

          <thead>
            <tr>
              {["SEQ.", "Brand", "Style", "Color", "Part"].map((col) => (
                <th key={col} className={`${thBase} border-b border-[#ebf1f7]`}>
                  {col}
                </th>
              ))}
              <th className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
              {sizeLabels.map((label) => (
                <th
                  key={label}
                  className={`${thBase} border-b border-[#ebf1f7] text-center ${
                    label === "TTL" ? "border-r-2 border-r-[#e3e9ef]" : ""
                  }`}
                >
                  {label}
                </th>
              ))}
              <th className="border-r border-b border-[#ebf1f7] bg-[#f5f8fc] p-0" />
              {["LAYER QTY", "GMT Qty.", "Marker Length", "Fabric Qty", "Cut Time", "Remark"].map(
                (col) => (
                  <th key={col} className={`${thBase} border-b border-[#ebf1f7] last:border-r-0`}>
                    {col}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) =>
              row.kind === "total" ? (
                <TotalRow key={row.id} row={row} />
              ) : (
                <DataRow key={row.id} row={row} />
              ),
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function DailyOutputPerTableTable() {
  return (
    <div className="flex flex-col gap-6">
      {dailyOutputPerTableGroups.map((group) => (
        <TableSection key={group.tableNo} tableNo={group.tableNo} rows={group.rows} />
      ))}
    </div>
  );
}
