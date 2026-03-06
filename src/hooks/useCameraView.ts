import { useCallback, useMemo } from "react";
import { HEADER_HEIGHT } from "../data/constants";
import type { SetTransformFn, TargetType } from "../types/layout";
import { getBounds } from "./useGetBounds";
import useGetTargets from "./useGetTargets";

export function useCameraView(type: TargetType, shiftX: number, shiftY = 0) {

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
      const nextY = - (bounds.centerY * nextScale - viewportCenterY - shiftY);

      setTransform(nextX, nextY, nextScale, animationTime, "easeOut");
    },
    [bounds.centerX, bounds.centerY, shiftY],
  );

  return {
    focusBoard,
  };
}
