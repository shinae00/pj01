export type TransportMode = "sea" | "air" | "road";

export interface ShipmentCardData {
  id: string;
  mode: TransportMode;
  modeLabel: string;
  carrier: string;
  containerNo: string;
  description?: string;
  cbm: number;
  etd: string;
  eta: string;
  actualInFty?: string;
  freightNote?: { label: string; date: string; tone?: "danger" | "primary" };
}

export interface KanbanColumnData {
  id: string;
  title: string;
  count: number;
  subtitle: string;
  accent: string;
  cards: ShipmentCardData[];
}
