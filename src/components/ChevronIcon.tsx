export type ChevronDirection = "down" | "right" | "up";

/** Monolis DS Icon/12 chevron — 9×5px glyph in 12×12 container */
const CHEVRON_12_PATH =
  "M8.17372 0.120904C8.36562 -0.0446209 8.65561 -0.0409223 8.84364 0.137018C9.03144 0.314924 9.05088 0.603845 8.89638 0.804496L8.86318 0.843558L5.22647 4.68681C4.85662 5.0775 4.24986 5.10197 3.85049 4.76005L3.77334 4.68681L0.136636 0.843558C-0.0529852 0.643077 -0.0440979 0.326821 0.156167 0.137018C0.356716 -0.052766 0.673385 -0.0444473 0.863196 0.156061L4.31832 3.80741C4.41694 3.91163 4.58287 3.91163 4.68149 3.80741L8.13661 0.156061L8.17372 0.120904Z";

/** Monolis DS Icon/16 chevron — 12×6.67px glyph in 16×16 container */
const CHEVRON_16_PATH =
  "M10.8983 0.161206C11.1542 -0.0594946 11.5408 -0.0545631 11.7915 0.18269C12.0419 0.419898 12.0678 0.805127 11.8618 1.07266L11.8176 1.12474L6.96862 6.24908C6.47549 6.77 5.66648 6.80263 5.13399 6.34673L5.03113 6.24908L0.182181 1.12474C-0.070647 0.857436 -0.0587972 0.435761 0.208223 0.18269C0.475622 -0.0703546 0.897847 -0.0592631 1.15093 0.208081L5.75776 5.07654C5.88926 5.21551 6.11049 5.21551 6.24199 5.07654L10.8488 0.208081L10.8983 0.161206Z";

const SPECS = {
  12: { box: 12, width: 9, height: 5, path: CHEVRON_12_PATH, fill: "#838C94" },
  16: { box: 16, width: 12, height: 6.67, path: CHEVRON_16_PATH, fill: "#69727A" },
} as const;

export function ChevronIcon({
  size = 12,
  direction = "down",
  className = "",
}: {
  size?: 12 | 16;
  direction?: ChevronDirection;
  className?: string;
}) {
  const spec = SPECS[size];
  const rotation =
    direction === "right" ? "-rotate-90" : direction === "up" ? "rotate-180" : "";

  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{ width: spec.box, height: spec.box }}
    >
      <span className="relative size-full">
        <svg
          className={`absolute left-1/2 -translate-x-1/2 ${rotation}`}
          style={{
            top: "29.17%",
            width: spec.width,
            height: spec.height,
          }}
          viewBox={`0 0 ${spec.width} ${spec.height}`}
          fill="none"
        >
          <path d={spec.path} fill={spec.fill} />
        </svg>
      </span>
    </span>
  );
}

/** GNB accordion: collapsed → right, expanded → down. Static menus always show down. */
export function resolveNavChevronDirection(
  chevron: "down" | "right",
  open?: boolean,
): ChevronDirection {
  if (chevron === "right") return "down";
  return open ? "down" : "right";
}
