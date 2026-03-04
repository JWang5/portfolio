import { useCallback, useMemo } from "react";
import type { ReactZoomPanPinchContentRef } from "react-zoom-pan-pinch";
import portfolioData from "../data/data.json";

export type SetTransformFn = ReactZoomPanPinchContentRef["setTransform"];

type Target = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Bounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  centerX: number;
  centerY: number;
};

type HintLine = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
};

const CANVAS_SIZE = 4000;
const HEADER_HEIGHT = 80;
const TOP_SAFE_GAP = 20;

function getJourneyItemSize(type: string): { width: number; height: number } {
  if (type === "diploma") return { width: 288, height: 192 };
  if (type === "id-badge") return { width: 160, height: 224 };
  if (type === "offer-letter") return { width: 256, height: 320 };
  return { width: 0, height: 0 };
}

function getBounds(targets: Target[]): Bounds {
  const minX = Math.min(...targets.map((item) => item.x));
  const minY = Math.min(...targets.map((item) => item.y));
  const maxX = Math.max(...targets.map((item) => item.x + item.width));
  const maxY = Math.max(...targets.map((item) => item.y + item.height));

  return {
    minX,
    minY,
    maxX,
    maxY,
    centerX: (minX + maxX) / 2,
    centerY: (minY + maxY) / 2,
  };
}

function getJourneyHintLine(
  centerPos: number,
  targetX: number,
  targetY: number,
): HintLine {
  const startX = centerPos + 360;
  const startY = centerPos + 250;
  const hintVectorX = targetX - startX;
  const hintVectorY = targetY + 80 - startY;
  const hintVectorLength = Math.hypot(hintVectorX, hintVectorY) || 1;
  const hintLength = 200;

  return {
    startX,
    startY,
    endX: startX + (hintVectorX / hintVectorLength) * hintLength,
    endY: startY + (hintVectorY / hintVectorLength) * hintLength,
  };
}

function getBackHintLine(targetX: number, targetY: number): HintLine {
  const journeyBackX = targetX - 550;
  const journeyBackY = targetY + 200;
  return {
    startX: journeyBackX + 160,
    startY: journeyBackY - 60,
    endX: journeyBackX + 20,
    endY: journeyBackY - 20,
  };
}

export function useDesktopSurfaceLayout() {
  const centerPos = CANVAS_SIZE / 2;

  const journeyTargets = useMemo<Target[]>(
    () =>
      portfolioData.journey.map((item) => {
        const size = getJourneyItemSize(item.type);
        return {
          x: centerPos + item.offsetX,
          y: centerPos + item.offsetY,
          width: size.width,
          height: size.height,
        };
      }),
    [centerPos],
  );

  const journeyBounds = useMemo(() => getBounds(journeyTargets), [journeyTargets]);

  const mainTargets = useMemo<Target[]>(
    () => [
      ...portfolioData.stickyNotes.map((note) => ({
        x: centerPos + note.offsetX,
        y: centerPos + note.offsetY,
        width: 256,
        height: 256,
      })),
      ...portfolioData.projects.map((project) => ({
        x: centerPos + project.offsetX,
        y: centerPos + project.offsetY,
        width: 288,
        height: 320,
      })),
      {
        x: centerPos - 680,
        y: centerPos - 270,
        width: 320,
        height: 430,
      },
      {
        x: centerPos + portfolioData.receipt.offsetX,
        y: centerPos + portfolioData.receipt.offsetY,
        width: 288,
        height: 460,
      },
      {
        x: centerPos - 200,
        y: centerPos + 200,
        width: 8,
        height: 208,
      },
    ],
    [centerPos],
  );

  const mainBounds = useMemo(() => getBounds(mainTargets), [mainTargets]);

  const journeyHint = useMemo(
    () =>
      getJourneyHintLine(centerPos, journeyBounds.centerX, journeyBounds.centerY),
    [centerPos, journeyBounds.centerX, journeyBounds.centerY],
  );

  const backHint = useMemo(
    () => getBackHintLine(journeyBounds.centerX, journeyBounds.centerY),
    [journeyBounds.centerX, journeyBounds.centerY],
  );

  const focusJourney = useCallback(
    (setTransform: SetTransformFn) => {
      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;
      const viewportCenterY = viewHeight / 2 + HEADER_HEIGHT / 2;
      const nextScale = 1;
      const nextX = -(journeyBounds.centerX * nextScale - viewWidth / 2);
      const nextY = -(journeyBounds.centerY * nextScale - viewportCenterY);

      setTransform(nextX, nextY, nextScale, 800, "easeOut");
    },
    [journeyBounds.centerX, journeyBounds.centerY],
  );

  const focusMainContent = useCallback(
    (setTransform: SetTransformFn, animationTime = 800) => {
      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;
      const viewportCenterY = viewHeight / 2 + HEADER_HEIGHT / 2;
      const nextScale = 1;
      const nextX = -(mainBounds.centerX * nextScale - viewWidth / 2);
      const centeredY = -(mainBounds.centerY * nextScale - viewportCenterY);
      const safeTopY = HEADER_HEIGHT + TOP_SAFE_GAP - mainBounds.minY * nextScale;
      const nextY = Math.max(centeredY, safeTopY);

      setTransform(nextX, nextY, nextScale, animationTime, "easeOut");
    },
    [mainBounds.centerX, mainBounds.centerY, mainBounds.minY],
  );

  const resetView = useCallback(
    (setTransform: SetTransformFn) => {
      focusMainContent(setTransform, 800);
    },
    [focusMainContent],
  );

  return {
    CANVAS_SIZE,
    centerPos,
    journeyHint,
    backHint,
    focusJourney,
    focusMainContent,
    resetView,
  };
}
