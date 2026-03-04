import {
  animate,
  motion,
  motionValue,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import portfolioData from "../data/data.json";

interface EvidenceBoardProps {
  centerPos: number;
  resetSignal?: number;
}

export type JourneyDataType = {
  id: string;
  type: string;
  title: string;
  institution?: string;
  organization?: string;
  year: string;
  offsetX: number;
  offsetY: number;
  rotation: number;
};

type PositionValues = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

type JourneyRenderable = JourneyDataType & {
  width: number;
  height: number;
  initialX: number;
  initialY: number;
};

function getJourneyItemSize(type: string) {
  if (type === "diploma") return { width: 288, height: 192 };
  if (type === "id-badge") return { width: 160, height: 224 };
  if (type === "offer-letter") return { width: 256, height: 320 };
  return { width: 0, height: 0 };
}

function createPositionValues(items: JourneyRenderable[]) {
  return Object.fromEntries(
    items.map((item) => [
      item.id,
      { x: motionValue(item.initialX), y: motionValue(item.initialY) },
    ]),
  ) as Record<string, PositionValues>;
}

function Diploma({ item }: { item: JourneyDataType }) {
  return (
    <div className="w-72 h-48 bg-[#FFF8DC] border-4 border-[#D2B48C] shadow-md p-4 flex flex-col items-center justify-center font-typewriter relative">
      <div className="border-2 border-double border-[#D2B48C] w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[#FDF5D3]">
        <h3 className="text-xl font-bold font-sans mb-2 uppercase text-[#5C4033]">
          {item.title}
        </h3>
        <p className="text-sm italic mb-1 text-[#8B4513] font-serif">
          {item.institution}
        </p>
        <p className="text-xs text-[#5C4033]">{item.year}</p>
        <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full border-2 border-yellow-700/60 opacity-60 flex items-center justify-center shadow-inner">
          <span className="text-[8px] font-stamp text-yellow-900 tracking-tighter">
            OFFICIAL
          </span>
        </div>
      </div>
    </div>
  );
}

function IdBadge({ item }: { item: JourneyDataType }) {
  return (
    <div className="w-40 h-56 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col items-center pt-8 pb-3 relative">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-2 bg-canvas rounded-full shadow-inner border border-gray-100"></div>
      <div className="w-20 h-20 bg-gray-100 rounded-md mb-3 border-2 border-gray-200 overflow-hidden shrink-0">
        <img
          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item.id}`}
          alt="avatar"
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-sm font-bold font-sans text-center px-1 leading-tight text-ink w-full">
        {item.title}
      </h3>
      <p className="text-[10px] text-blue-600 font-bold mt-1 uppercase tracking-wider">
        {item.organization}
      </p>
      <div className="mt-auto w-full bg-blue-600 text-white text-center py-[2px] text-[10px] font-typewriter tracking-widest uppercase">
        {item.year}
      </div>
    </div>
  );
}

function OfferLetter({ item }: { item: JourneyDataType }) {
  return (
    <div className="w-64 h-80 bg-paper shadow-md p-6 font-typewriter text-xs text-gray-800 flex flex-col paper-noisy relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/5 to-transparent pointer-events-none mix-blend-multiply opacity-50"></div>
      <div className="border-b border-gray-300 pb-2 mb-4 relative z-10">
        <h3 className="text-lg font-bold uppercase tracking-wider">
          {item.organization}
        </h3>
        <p className="text-muted mt-1">{item.year}</p>
      </div>
      <p className="mb-4 relative z-10 text-ink">Dear Jiayi,</p>
      <p className="mb-2 leading-relaxed relative z-10 text-ink">
        We are thrilled to offer you the position of{" "}
        <strong className="bg-yellow-200 text-lg px-1 text-ink">
          {item.title}
        </strong>
        .
      </p>
      <p className="mb-4 leading-relaxed line-clamp-4 relative z-10 text-ink/80">
        Your skills align perfectly with our mission. We are excited for you to
        join our team and contribute to our fast-paced environment.
      </p>
      <div className="mt-auto relative z-10">
        <p className="text-ink">Sincerely,</p>
        <div className="font-hand text-2xl text-blue-800 mt-1 rotate-[-2deg] opacity-90">
          Recruitment Team
        </div>
      </div>
    </div>
  );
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

function EvidenceBoard({ centerPos, resetSignal = 0 }: EvidenceBoardProps) {
  const baseItems = useMemo<JourneyRenderable[]>(
    () =>
      portfolioData.journey.map((item) => {
        const { width, height } = getJourneyItemSize(item.type);
        return {
          ...item,
          width,
          height,
          initialX: centerPos + item.offsetX,
          initialY: centerPos + item.offsetY,
        };
      }),
    [centerPos],
  );

  const positionValues = useMemo(() => createPositionValues(baseItems), [baseItems]);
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
    <div className="absolute inset-0 pointer-events-none" data-tick={renderTick}>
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
          onDrag={(offsetX, offsetY) => handleItemDrag(item.id, offsetX, offsetY)}
          onDragEnd={() => handleItemDragEnd(item.id)}
        />
      ))}
    </div>
  );
}

export default EvidenceBoard;
