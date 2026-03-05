import type { ReactZoomPanPinchContentRef } from "react-zoom-pan-pinch";

export type SetTransformFn = ReactZoomPanPinchContentRef["setTransform"];

export type Target = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Bounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  centerX: number;
  centerY: number;
};

export type HintLine = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
};
