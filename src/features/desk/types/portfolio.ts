import type { JourneyItem } from "./journey";

export type PortfolioProject = {
  id: string;
  type?: "polaroid";
  title: string;
  coverImage?: string;
  image: string;
  videoUrl?: string;
  date: string;
  problem: string;
  solution: string;
  stack: string[];
  backgroundColor?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  offsetX: number;
  offsetY: number;
  rotation: number;
};

export interface StickyNoteData {
  id: string;
  type: "sticky-note";
  offsetX: number;
  offsetY: number;
  rotation: number;
  color: string;
  title: string;
  subtitle: string;
  icon: string;
}

export interface ReceiptItem {
  name: string;
  price: string;
  bold?: boolean;
}

export interface ReceiptData {
  type: "receipt";
  title: string;
  subtitle: string;
  items: ReceiptItem[];
  total: string;
  footer: string;
  offsetX: number;
  offsetY: number;
  rotation: number;
}

export interface SkillCardData {
  type: "skill-card";
  offsetX: number;
  offsetY: number;
  rotation: number;
}

export interface PencilData {
  type: "pencil";
  offsetX: number;
  offsetY: number;
}

export interface PortfolioData {
  stickyNotes: StickyNoteData[];
  projects: PortfolioProject[];
  receipt: ReceiptData;
  journey: JourneyItem[];
  skillCard: SkillCardData;
  pencil: PencilData;
}

export type ActiveItem = {
  type: "project";
  id: string;
  project: PortfolioProject;
};
