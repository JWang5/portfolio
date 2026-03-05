import {
  animate,
  motion,
  motionValue,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import portfolioData from "../../data/data.json";
import { useCameraView } from "../../hooks/useCameraView";
import useJourneyItemLayout from "../../hooks/useJourneyItemLayout";
import useNavigationHintPos from "../../hooks/useNavigationHintPos";
import NavigationHints from "../NavigationHints";
import Diploma from "./Diploma";
import IdBadge from "./IdBadge";
import OfferLetter from "./OfferLetter";
import type { JourneyDataType } from "../../types/JourneyDataType";

interface EvidenceBoardProps {
  centerPos: number;
  resetSignal?: number;
  setTransform: (x: number, y: number, scale: number) => void;
}

type PositionValues = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

type JourneyRenderable = JourneyDataType & {
  initialX: number;
  initialY: number;
};

function createPositionValues(items: JourneyRenderable[]) {
  return Object.fromEntries(
    items.map((item) => [
      item.id,
      { x: motionValue(item.initialX), y: motionValue(item.initialY) },
    ]),
  ) as Record<string, PositionValues>;
}

function JourneyItem({
  item,
  x,
  y,
  index,
  onDragStart,
  onDrag,
  onDragEnd,
}: {
  item: JourneyDataType;
  x: MotionValue<number>;
  y: MotionValue<number>;
  index: number;
  onDragStart: () => void;
  onDrag: (offsetX: number, offsetY: number) => void;
  onDragEnd: () => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div
      drag
      dragMomentum={false}
      animate={{ rotate: item.rotation }}
      transition={
        isDragging ? undefined : { type: "spring", damping: 18, stiffness: 180 }
      }
      whileHover={{ scale: 1.02, zIndex: item.type === "diploma" ? 999 : 120 }}
      whileDrag={{ scale: 1.03, zIndex: 1000, cursor: "grabbing" }}
      className="absolute no-pan pointer-events-auto"
      onPointerDown={(e) => e.stopPropagation()}
      style={{ zIndex: 10 + (index % 5), x, y }}
      onDragStart={() => {
        setIsDragging(true);
        onDragStart();
      }}
      onDrag={(_, info: PanInfo) => onDrag(info.offset.x, info.offset.y)}
      onDragEnd={() => {
        setIsDragging(false);
        onDragEnd();
      }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-2xl z-20 drop-shadow-md pointer-events-none">
        📍
      </div>
      {item.type === "diploma" && <Diploma item={item} />}
      {item.type === "id-badge" && <IdBadge item={item} />}
      {item.type === "offer-letter" && <OfferLetter item={item} />}
    </motion.div>
  );
}

export default function EvidenceBoard({
  centerPos,
  resetSignal = 0,
  setTransform,
}: EvidenceBoardProps) {
  const { backHint } = useNavigationHintPos();
  const { getJourneyItemSize } = useJourneyItemLayout();
  const { focusBoard } = useCameraView("main", 0);

  const baseItems = useMemo<JourneyRenderable[]>(
    () =>
      portfolioData.journey.map((item) => {
        const { width, height } = getJourneyItemSize(item.type);
        return {
          ...item,
          width,
          height,
          initialX: centerPos + item.offsetX + 500,
          initialY: centerPos + item.offsetY,
        };
      }),
    [centerPos, getJourneyItemSize],
  );

  const positionValues = useMemo(
    () => createPositionValues(baseItems),
    [baseItems],
  );
  const dragStartRef = useRef<Record<string, { x: number; y: number }>>({});
  const [renderTick, setRenderTick] = useState(0);
  const framePendingRef = useRef(false);

  const requestRender = () => {
    if (framePendingRef.current) return;
    framePendingRef.current = true;
    window.requestAnimationFrame(() => {
      framePendingRef.current = false;
      setRenderTick((prev) => prev + 1);
    });
  };

  useEffect(() => {
    const controls = [];

    for (const item of baseItems) {
      const values = positionValues[item.id];
      if (!values) continue;
      controls.push(
        animate(values.x, item.initialX, {
          type: "spring",
          damping: 18,
          stiffness: 180,
          onUpdate: requestRender,
        }),
      );
      controls.push(
        animate(values.y, item.initialY, {
          type: "spring",
          damping: 18,
          stiffness: 180,
          onUpdate: requestRender,
        }),
      );
    }
    requestRender();

    return () => {
      controls.forEach((control) => control.stop());
    };
  }, [baseItems, positionValues, resetSignal]);

  const items = baseItems.map((item) => {
    const values = positionValues[item.id];
    const currentX = values?.x.get() ?? item.initialX;
    const currentY = values?.y.get() ?? item.initialY;

    return {
      ...item,
      x: currentX,
      y: currentY,
      motionX: values.x,
      motionY: values.y,
      centerX: currentX + item.width / 2,
      centerY: currentY + item.height / 2,
    };
  });

  const handleItemDragStart = (id: string) => {
    const values = positionValues[id];
    if (!values) return;
    dragStartRef.current[id] = { x: values.x.get(), y: values.y.get() };
  };

  const handleItemDrag = (id: string, offsetX: number, offsetY: number) => {
    const start = dragStartRef.current[id];
    const values = positionValues[id];
    if (!start || !values) return;

    values.x.set(start.x + offsetX);
    values.y.set(start.y + offsetY);
    requestRender();
  };

  const handleItemDragEnd = (id: string) => {
    delete dragStartRef.current[id];
    requestRender();
  };

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      data-tick={renderTick}
    >
      <svg className="absolute w-full h-full pointer-events-none z-10 overflow-visible">
        {items.map((item, index) => {
          if (index === 0) return null;
          const prev = items[index - 1];
          const midX = (prev.centerX + item.centerX) / 2;
          const midY = (prev.centerY + item.centerY) / 2 + 50;

          return (
            <path
              key={`yarn-${item.id}`}
              d={`M ${prev.centerX} ${prev.centerY} Q ${midX} ${midY} ${item.centerX} ${item.centerY}`}
              fill="transparent"
              stroke="currentColor"
              strokeWidth="3"
              className="text-yarn drop-shadow-yarn opacity-80"
            />
          );
        })}
      </svg>

      {items.map((item, index) => (
        <JourneyItem
          key={item.id}
          item={item}
          x={item.motionX}
          y={item.motionY}
          index={index}
          onDragStart={() => handleItemDragStart(item.id)}
          onDrag={(offsetX, offsetY) =>
            handleItemDrag(item.id, offsetX, offsetY)
          }
          onDragEnd={() => handleItemDragEnd(item.id)}
        />
      ))}
      <NavigationHints
        startX={backHint.startX}
        startY={backHint.startY}
        endX={backHint.endX}
        endY={backHint.endY}
        label="back"
        bend={40}
        onJourneyClick={() => focusBoard(setTransform)}
      />
    </div>
  );
}
