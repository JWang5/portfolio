import { useCallback, useMemo } from "react";
import { HEADER_HEIGHT } from "../data/constants";
import { getBounds } from "./useGetBounds";
import useGetTargets from "./useGetTargets";
import type { SetTransformFn, TargetType } from "../types/layout";

export function useCameraView(type: TargetType, shiftX: number) {

  const targets = useGetTargets(type, shiftX);
  const bounds = useMemo(() => getBounds(targets), [targets]);

  // Camera action to center viewport on journey bounds.
  const focusBoard = useCallback(
    (setTransform: SetTransformFn, animationTime = 800) => {

      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;

      const viewportCenterY = viewHeight / 2 + HEADER_HEIGHT / 2;
      const nextScale = 1;

      const nextX = -(bounds.centerX * nextScale - viewWidth / 2);
      const nextY = HEADER_HEIGHT - (bounds.centerY * nextScale - viewportCenterY);

      setTransform(nextX, nextY, nextScale, animationTime, "easeOut");
    },
    [bounds.centerX, bounds.centerY],
  );

  return {
    focusBoard,
  };
}
