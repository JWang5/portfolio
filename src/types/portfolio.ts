export type PortfolioProject = {
  id: string;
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

export type ActiveItem = {
  type: "project";
  id: string;
  project: PortfolioProject;
};
