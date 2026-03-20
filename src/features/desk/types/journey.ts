export type JourneyItemType = "diploma" | "id-badge" | "offer-letter";

export interface JourneyItem {
  id: string;
  type: JourneyItemType;
  title: string;
  institution?: string;
  organization?: string;
  year: string;
  offsetX: number;
  offsetY: number;
  rotation: number;
}
