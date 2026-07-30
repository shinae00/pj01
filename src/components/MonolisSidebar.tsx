import { Link, useLocation } from "react-router-dom";
import { useState, type ReactNode } from "react";
import { figmaAssets } from "../assets/figmaAssets";
import { ChevronIcon, resolveNavChevronDirection } from "./ChevronIcon";

const spreadingCuttingSubItems = [
  { label: "Cutting Plan(Weekly)", to: "/cutting-plan/weekly" },
  { label: "Cutting Plan(Ratio)", to: "/cutting-plan/ratio" },
  { label: "Daily Output", to: "/cutting-plan/daily-output/item" },
  { label: "Outsourcing", to: "/cutting-plan/outsourcing" },
] as const;

const mesItems = [
  { label: "Warehouse", icon: figmaAssets.iconWarehouse, expandable: true, chevron: "down" as const },
  { label: "Material - IN", to: "/container-in", affiliation: true },
  { label: "Material - OUT", to: "/material-out", affiliation: true, affiliationActive: true },
  { label: "Outsourcing", to: "/outsourcing", affiliation: true, affiliationActive: true },
  {
    label: "Spreading & Cutting",
    icon: figmaAssets.iconSpreadingCutting,
    expandable: true,
    chevron: "down" as const,
    subItems: spreadingCuttingSubItems,
  },
  { label: "Sewing", icon: figmaAssets.iconSewing },
  { label: "Finishing & Packing", icon: figmaAssets.iconFinishingPacking },
] as const;

function isMaterialInRoute(pathname: string) {
  return (
    pathname.startsWith("/container-in") ||
    pathname.startsWith("/list-view") ||
    pathname.startsWith("/shipment")
  );
}

function isMaterialOutRoute(pathname: string) {
  return pathname.startsWith("/material-out");
}

function isOutsourcingRoute(pathname: string) {
  return pathname.startsWith("/outsourcing");
}

function isCuttingPlanWeeklyRoute(pathname: string) {
  return pathname.startsWith("/cutting-plan/weekly");
}

function isCuttingPlanRatioRoute(pathname: string) {
  return pathname.startsWith("/cutting-plan/ratio");
}

function isDailyOutputRoute(pathname: string) {
  return pathname.startsWith("/cutting-plan/daily-output");
}

function isOutsourcingCutRoute(pathname: string) {
  return pathname.startsWith("/cutting-plan/outsourcing");
}

function isSpreadingCuttingSubRoute(pathname: string, to?: string) {
  if (to === "/cutting-plan/weekly") return isCuttingPlanWeeklyRoute(pathname);
  if (to === "/cutting-plan/ratio") return isCuttingPlanRatioRoute(pathname);
  if (to === "/cutting-plan/daily-output/item") return isDailyOutputRoute(pathname);
  if (to === "/cutting-plan/outsourcing") return isOutsourcingCutRoute(pathname);
  return false;
}

function NavIcon({ src, alt = "" }: { src: string; alt?: string }) {
  return <img alt={alt} className="size-4 shrink-0" src={src} />;
}

/** Figma Icon/16 affiliation — 2px dot centered in 16×16 */
function NavAffiliationBullet({ active = false }: { active?: boolean }) {
  return (
    <span aria-hidden className="relative inline-flex size-4 shrink-0 overflow-hidden">
      <span
        className="absolute left-1/2 top-[43.75%] size-[2px] -translate-x-1/2 rounded-full"
        style={{ backgroundColor: active ? "#5550FF" : "#69727A" }}
      />
    </span>
  );
}

export function MonolisSidebar() {
  const { pathname } = useLocation();
  const [spreadingOpen, setSpreadingOpen] = useState(true);

  return (
    <aside className="sticky top-0 relative flex h-screen w-[240px] shrink-0 flex-col rounded-r-2xl border-r border-[#e3e9ef] bg-[#fafcff] pb-8 pl-3 pr-1.5 pt-6">
      <div className="mb-2 flex items-center gap-2 px-2">
        <div className="size-8 shrink-0 overflow-hidden rounded-full">
          <img
            alt="Mono Lee"
            className="size-full object-cover"
            src={figmaAssets.avatar}
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium text-[#515961]">Mono Lee</p>
          <p className="truncate text-[12px] text-[#838c94]">Department</p>
        </div>
        <button
          type="button"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#e3e9ef] bg-white"
          aria-label="Notifications"
        >
          <NavIcon src={figmaAssets.iconProfileBell} alt="Notifications" />
        </button>
      </div>

      <nav className="mt-2 flex flex-1 flex-col overflow-y-auto pr-1">
        <NavSection title="Analysis">
          <NavItem label="Dashboard" icon={figmaAssets.iconDashboard} />
        </NavSection>

        <NavSection title="Order">
          <NavItem label="Sales Order" icon={figmaAssets.iconSalesOrder} />
          <NavItem label="Order Tracking" icon={figmaAssets.iconOrderTracking} />
          <NavItem label="Cost Breakdown" icon={figmaAssets.iconCostBreakdown} />
        </NavSection>

        <NavSection title="Material">
          <NavItem label="Purchase" icon={figmaAssets.iconPurchase} expandable chevron="down" />
          <NavItem label="Material Shipment" icon={figmaAssets.iconMaterialShipment} />
          <NavItem label="Material Payment" icon={figmaAssets.iconMaterialPayment} />
        </NavSection>

        <NavSection title="Production">
          <NavItem label="Schedule" icon={figmaAssets.iconSchedule} />
          <NavItem label="Report" icon={figmaAssets.iconReport} expandable chevron="right" />
          <NavItem
            label="Garment Shipment"
            icon={figmaAssets.iconGarmentShipment}
            expandable
            chevron="right"
          />
        </NavSection>

        <NavSection title="MES">
          {mesItems.map((item) => {
            if ("subItems" in item && item.subItems) {
              return (
                <NavExpandableItem
                  key={item.label}
                  label={item.label}
                  icon={item.icon}
                  open={spreadingOpen}
                  onToggle={() => setSpreadingOpen((prev) => !prev)}
                  chevron="down"
                >
                  {item.subItems.map((subItem) => {
                    const subActive =
                      "to" in subItem && subItem.to
                        ? isSpreadingCuttingSubRoute(pathname, subItem.to)
                        : false;
                    return (
                      <NavItem
                        key={subItem.label}
                        label={subItem.label}
                        to={"to" in subItem ? subItem.to : undefined}
                        active={subActive}
                        affiliation
                        affiliationActive
                        sub
                      />
                    );
                  })}
                </NavExpandableItem>
              );
            }

            const active =
              item.label === "Material - IN"
                ? isMaterialInRoute(pathname)
                : item.label === "Material - OUT"
                  ? isMaterialOutRoute(pathname)
                  : item.label === "Outsourcing"
                    ? isOutsourcingRoute(pathname)
                    : false;

            return (
              <NavItem
                key={item.label}
                label={item.label}
                to={"to" in item ? item.to : undefined}
                icon={"icon" in item ? item.icon : undefined}
                active={active}
                expandable={"expandable" in item ? item.expandable : false}
                chevron={"chevron" in item ? item.chevron : undefined}
                affiliation={"affiliation" in item ? item.affiliation : false}
                affiliationActive={
                  "affiliationActive" in item && active ? item.affiliationActive : false
                }
              />
            );
          })}
        </NavSection>

        <NavSection title="My Approval" className="mt-auto">
          <NavItem label="Request Inbox" icon={figmaAssets.iconRequestInbox} />
          <NavItem label="Approve Inbox" icon={figmaAssets.iconApproveInbox} badge="3" />
        </NavSection>

        <NavItem label="Master" icon={figmaAssets.iconMaster} />
      </nav>

      <footer className="mt-auto shrink-0 px-4">
        <div className="h-[18px] w-[120px]">
          <img
            alt="Monolis"
            className="size-full object-contain object-left"
            src={figmaAssets.logoMonolis}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-[#838c94]">©️2025 SIJE All right reserved</p>
      </footer>

      <button
        type="button"
        aria-label="Collapse sidebar"
        className="absolute -right-3 top-10 flex size-8 items-center justify-center rounded-full border border-[#e3e9ef] bg-[#fafcff] shadow-[0px_0px_6px_rgba(0,0,0,0.1)]"
      >
        <span className="text-[#838c94]">‹</span>
      </button>
    </aside>
  );
}

function NavSection({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-b border-[#ebf1f7] pt-2 pb-4 ${className}`}>
      {title ? (
        <div className="flex flex-col gap-2">
          <p className="px-2 py-1 text-[12px] leading-[1.4] text-[#838c94]">{title}</p>
          <div className="flex flex-col gap-0.5">{children}</div>
        </div>
      ) : (
        <div className="flex flex-col gap-0.5">{children}</div>
      )}
    </div>
  );
}

function NavExpandableItem({
  label,
  icon,
  open,
  onToggle,
  chevron = "down",
  children,
}: {
  label: string;
  icon?: string;
  open: boolean;
  onToggle: () => void;
  chevron?: "down" | "right";
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[33px] max-h-[33px] w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-[#838c94]"
      >
        {icon && <NavIcon src={icon} />}
        <span className="flex-1 truncate text-[14px] font-medium">{label}</span>
        <NavChevron chevron={chevron} open={open} />
      </button>
      {open && <div className="flex flex-col gap-0.5">{children}</div>}
    </div>
  );
}

function NavChevron({
  chevron,
  open,
}: {
  chevron: "down" | "right";
  open?: boolean;
}) {
  return (
    <ChevronIcon
      size={12}
      direction={resolveNavChevronDirection(chevron, open)}
    />
  );
}

function NavItem({
  label,
  to,
  icon,
  active = false,
  expandable = false,
  chevron = "down",
  affiliation = false,
  affiliationActive = false,
  badge,
}: {
  label: string;
  to?: string;
  icon?: string;
  active?: boolean;
  expandable?: boolean;
  chevron?: "down" | "right";
  affiliation?: boolean;
  affiliationActive?: boolean;
  sub?: boolean;
  badge?: string;
}) {
  const className = `flex min-h-[33px] max-h-[33px] w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left ${
    active ? "bg-[#eeedff] text-[#5550ff]" : "text-[#838c94]"
  }`;

  const leadingIcon = affiliation ? (
    <NavAffiliationBullet active={affiliationActive && active} />
  ) : icon ? (
    <NavIcon src={icon} />
  ) : null;

  const content = (
    <>
      {leadingIcon}
      <span className="flex-1 truncate text-[14px] font-medium">{label}</span>
      {badge && (
        <span className="rounded-full bg-[#feeeee] px-1.5 py-0.5 text-[11px] font-bold text-[#f65959]">
          {badge}
        </span>
      )}
      {expandable && <NavChevron chevron={chevron} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className}>
      {content}
    </button>
  );
}
