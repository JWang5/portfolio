import { useCallback, useMemo } from 'react';
import { HEADER_HEIGHT } from '../data/constants';
import type { SetTransformFn, TargetType } from '../types/layout';
import { getBounds } from './useGetBounds';
import useGetTargets from './useGetTargets';

const getWidthFitRatio = (viewWidth: number) => {
  if (viewWidth >= 1800) return 0.72;
  if (viewWidth >= 1440) return 0.78;
  return 0.85;
};

export function useCameraView(type: TargetType, shiftX: number, shiftY = 0) {
  const targets = useGetTargets(type, shiftX);
  const bounds = useMemo(() => getBounds(targets), [targets]);

  // Camera action to center viewport on journey bounds.
  const focusBoard = useCallback(
    (setTransform: SetTransformFn, animationTime = 800) => {
      const viewWidth = window.innerWidth;
      const viewHeight = window.innerHeight;
      const boundsWidth = Math.max(bounds.maxX - bounds.minX, 1);
      const widthFitRatio = getWidthFitRatio(viewWidth);

      const viewportCenterY = viewHeight / 2 + HEADER_HEIGHT / 2;
      const nextScale = Math.min(
        4,
        Math.max(0.1, (viewWidth * widthFitRatio) / boundsWidth),
      );

      const nextX = -(bounds.centerX * nextScale - viewWidth / 2);
      const nextY = -(bounds.centerY * nextScale - viewportCenterY - shiftY);

      setTransform(nextX, nextY, nextScale, animationTime, 'easeOut');
    },
    [bounds.centerX, bounds.centerY, bounds.maxX, bounds.minX, shiftY],
  );

  return {
    focusBoard,
  };
}
