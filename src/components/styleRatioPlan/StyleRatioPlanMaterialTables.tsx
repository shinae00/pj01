import { useEffect, useRef, useState, type ReactNode } from "react";
import type {
  MaterialTableGroup,
  MaterialTypeRow,
  SizeKey,
} from "../../types/styleRatioPlanDetail";
import {
  MATERIAL_TABLE_COLS,
  RATIO_SIZE_KEYS,
} from "../../types/styleRatioPlanDetail";
import { recalculateMaterialTypeRows } from "../../utils/materialTableCalculations";

function formatQty(value: number | null | undefined) {
  if (value == null) return "";
  return value.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

function Checkbox() {
  return <div className="size-4 shrink-0 rounded border border-[#838c94] bg-white" />;
}

function SepM() {
  return <div className="h-full w-2 shrink-0 bg-[#ebf1f7]" />;
}

function SepXS() {
  return <div className="h-full w-0.5 shrink-0 bg-[#ebf1f7]" />;
}

function NumberInput({
  value,
  placeholder = "0",
  onChange,
  allowDecimal = false,
}: {
  value?: number | null;
  placeholder?: string;
  onChange?: (value: number | null) => void;
  allowDecimal?: boolean;
}) {
  const [draft, setDraft] = useState(value != null ? String(value) : "");
  const focusedRef = useRef(false);

  useEffect(() => {
    if (!focusedRef.current) {
      setDraft(value != null ? String(value) : "");
    }
  }, [value]);

  return (
    <div className="flex w-full min-w-0 items-center rounded border border-[#dae0e6] bg-white px-2 py-1">
      <input
        type="text"
        inputMode="decimal"
        placeholder={placeholder}
        value={draft}
        onFocus={() => {
          focusedRef.current = true;
        }}
        onBlur={() => {
          focusedRef.current = false;
          setDraft(value != null ? String(value) : "");
        }}
        onChange={(event) => {
          const raw = event.target.value.replace(/,/g, "");
          if (raw === "") {
            setDraft("");
            onChange?.(null);
            return;
          }

          const pattern = allowDecimal ? /^-?\d*\.?\d*$/ : /^-?\d*$/;
          if (!pattern.test(raw)) return;

          setDraft(raw);

          // Keep intermediate decimal states (e.g. "9." / ".") without committing yet
          if (allowDecimal && (raw === "." || raw === "-" || raw === "-." || raw.endsWith("."))) {
            return;
          }

          const parsed = Number(raw);
          if (!Number.isNaN(parsed)) {
            onChange?.(parsed);
          }
        }}
        className="w-full min-w-0 bg-transparent text-right text-[14px] font-medium text-[#24232e] placeholder:text-[#c2cad1] outline-none"
      />
    </div>
  );
}

const GRADIENT_HEADER = "bg-gradient-to-br from-[#f7f8ff] to-[#f7fcfd]";

function HeaderLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`whitespace-normal break-words text-[14px] font-bold leading-[1.4] text-[#24232e] ${className}`}
    >
      {children}
    </span>
  );
}

function MaterialHeader() {
  const sizeLabels = ["XS", "S", "M", "L", "XL", "2XL"];
  const metaLabels = ["GMT PO.", "GMT Color", "Fabric Color"];
  const fabricLabels = [`Layer Q'ty`, "Marker Length", "YY (YD)", `Needed Fabric Q'ty (YD)`];

  return (
    <div className="grid" style={{ gridTemplateColumns: MATERIAL_TABLE_COLS }}>
      <div className="flex min-h-14 items-center justify-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2.5">
        <Checkbox />
      </div>
      <div className="flex min-h-14 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2">
        <HeaderLabel>No.</HeaderLabel>
      </div>
      {metaLabels.map((label) => (
        <div
          key={label}
          className="flex min-h-14 min-w-0 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2"
        >
          <HeaderLabel>{label}</HeaderLabel>
        </div>
      ))}
      <SepM />
      <div className="flex min-h-14 min-w-0 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2">
        <HeaderLabel>Type</HeaderLabel>
      </div>
      <SepXS />
      {sizeLabels.map((label) => (
        <div
          key={label}
          className={`flex min-h-14 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2 ${
            label === "M" ? GRADIENT_HEADER : "bg-[#f5f8fc]"
          }`}
        >
          <HeaderLabel>{label}</HeaderLabel>
        </div>
      ))}
      <SepXS />
      <div className="flex min-h-14 min-w-0 items-center border-r border-[#ebf1f7] bg-[#f5f8fc] px-3 py-2">
        <HeaderLabel>TTL</HeaderLabel>
      </div>
      <SepXS />
      {fabricLabels.map((label) => (
        <div
          key={label}
          className={`flex min-h-14 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2 ${GRADIENT_HEADER}`}
        >
          <HeaderLabel>{label}</HeaderLabel>
        </div>
      ))}
    </div>
  );
}

function MetaCell({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-9 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2">
      {children}
    </div>
  );
}

function MaterialTypeRowView({
  group,
  row,
  isFirst,
  onSizeChange,
  onLayerQtyChange,
  onMarkerLengthChange,
}: {
  group: MaterialTableGroup;
  row: MaterialTypeRow;
  isFirst: boolean;
  onSizeChange: (sizeKey: SizeKey, value: number | null) => void;
  onLayerQtyChange: (value: number | null) => void;
  onMarkerLengthChange: (value: number | null) => void;
}) {
  const isCutRatio = row.type === "CUT Ratio";

  return (
    <div className="grid bg-white" style={{ gridTemplateColumns: MATERIAL_TABLE_COLS }}>
      <div className="flex h-9 items-center justify-center border-r border-[#ebf1f7] px-3 py-2">
        {isFirst && <Checkbox />}
      </div>
      <MetaCell>
        {isFirst && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">{group.no}</span>
        )}
      </MetaCell>
      <MetaCell>
        {isFirst && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">{group.gmtPo}</span>
        )}
      </MetaCell>
      <MetaCell>
        {isFirst && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">{group.gmtColor}</span>
        )}
      </MetaCell>
      <MetaCell>
        {isFirst && (
          <span className="truncate text-[14px] font-medium text-[#24232e]">
            {group.fabricColor}
          </span>
        )}
      </MetaCell>
      <SepM />
      <div className="flex h-9 min-w-0 items-center border-r border-[#ebf1f7] px-3 py-2">
        <span className="truncate text-[14px] font-medium text-[#24232e]">{row.type}</span>
      </div>
      <SepXS />
      {RATIO_SIZE_KEYS.map((key) => (
        <div
          key={key}
          className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] p-1"
        >
          {row.editableSizes ? (
            <NumberInput value={row.sizes[key]} onChange={(value) => onSizeChange(key, value)} />
          ) : (
            <span className="w-full px-2 text-right text-[14px] font-medium text-[#24232e]">
              {formatQty(row.sizes[key])}
            </span>
          )}
        </div>
      ))}
      <SepXS />
      <div className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] px-3 py-2">
        {row.ttl != null && (
          <span className="w-full text-right text-[14px] font-bold text-[#24232e]">
            {formatQty(row.ttl)}
          </span>
        )}
      </div>
      <SepXS />
      <div className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] p-1">
        {row.editableLayerQty ? (
          <NumberInput value={row.layerQty} onChange={onLayerQtyChange} />
        ) : (
          row.layerQty != null && (
            <span className="w-full px-2 text-right text-[14px] font-medium text-[#24232e]">
              {formatQty(row.layerQty)}
            </span>
          )
        )}
      </div>
      <div className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] p-1">
        {row.editableMarkerLength ? (
          <NumberInput
            value={row.markerLength}
            allowDecimal
            onChange={onMarkerLengthChange}
          />
        ) : (
          row.markerLength != null && (
            <span className="w-full px-2 text-right text-[14px] font-medium text-[#24232e]">
              {formatQty(row.markerLength)}
            </span>
          )
        )}
      </div>
      <div className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] px-3 py-2">
        {isCutRatio && row.yy != null && (
          <span className="w-full text-right text-[14px] font-medium text-[#24232e]">
            {formatQty(row.yy)}
          </span>
        )}
      </div>
      <div className="flex h-9 min-w-0 items-center justify-center border-r border-[#ebf1f7] px-3 py-2">
        {isCutRatio && row.neededFabricQty != null && (
          <span className="w-full text-right text-[14px] font-medium text-[#24232e]">
            {formatQty(row.neededFabricQty)}
          </span>
        )}
      </div>
    </div>
  );
}

function MaterialGroupTable({
  group,
  onGroupChange,
}: {
  group: MaterialTableGroup;
  onGroupChange: (groupNo: number, typeRows: MaterialTypeRow[]) => void;
}) {
  function updateCutRatio(
    patch: Partial<Pick<MaterialTypeRow, "layerQty" | "markerLength">> & {
      sizes?: Partial<Record<SizeKey, number | null>>;
    },
  ) {
    const nextTypeRows = group.typeRows.map((row) => {
      if (row.type !== "CUT Ratio") return row;
      return {
        ...row,
        ...patch,
        sizes: patch.sizes ? { ...row.sizes, ...patch.sizes } : row.sizes,
      };
    });
    onGroupChange(group.no, recalculateMaterialTypeRows(nextTypeRows));
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[#e3e9ef]">
      <div className="w-full min-w-[960px]">
        <MaterialHeader />
        {group.typeRows.map((row, index) => (
          <MaterialTypeRowView
            key={row.type}
            group={group}
            row={row}
            isFirst={index === 0}
            onSizeChange={(sizeKey, value) => updateCutRatio({ sizes: { [sizeKey]: value } })}
            onLayerQtyChange={(value) => updateCutRatio({ layerQty: value })}
            onMarkerLengthChange={(value) => updateCutRatio({ markerLength: value })}
          />
        ))}
      </div>
    </div>
  );
}

export function StyleRatioPlanMaterialTables({
  groups,
  onGroupChange,
}: {
  groups: MaterialTableGroup[];
  onGroupChange: (groupNo: number, typeRows: MaterialTypeRow[]) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {groups.map((group) => (
        <MaterialGroupTable key={group.no} group={group} onGroupChange={onGroupChange} />
      ))}
    </div>
  );
}

export function StyleRatioPlanDetailFooter() {
  return (
    <div className="flex items-center justify-end gap-3 border-t border-[#e3e9ef] px-6 py-4">
      <p className="text-[13px] text-[#838c94]">
        Please complete all required fields.
      </p>
      <button
        type="button"
        disabled
        className="rounded-md bg-[#5550ff] px-4 py-2 text-[14px] font-medium text-white opacity-50"
      >
        Complete
      </button>
    </div>
  );
}
