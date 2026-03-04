import { animate, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

type Position = { x: number; y: number };

export function useDraggableMotion(
  initialX: number,
  initialY: number,
  resetSignal = 0,
) {
  const x = useMotionValue(initialX);
  const y = useMotionValue(initialY);
  const dragStartRef = useRef<Position>({ x: initialX, y: initialY });
  const hasMountedRef = useRef(false);

  useEffect(() => {
    dragStartRef.current = { x: initialX, y: initialY };

    if (!hasMountedRef.current) {
      x.set(initialX);
      y.set(initialY);
      hasMountedRef.current = true;
      return;
    }

    const xControl = animate(x, initialX, {
      type: "spring",
      damping: 18,
      stiffness: 180,
    });
    const yControl = animate(y, initialY, {
      type: "spring",
      damping: 18,
      stiffness: 180,
    });

    return () => {
      xControl.stop();
      yControl.stop();
    };
  }, [initialX, initialY, resetSignal, x, y]);

  return {
    x,
    y,
    dragStartRef,
  };
}
