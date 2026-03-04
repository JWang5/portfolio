import { motion, type PanInfo } from "framer-motion";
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

function getJourneyItemSize(type: string) {
  if (type === "diploma") {
    return { width: 288, height: 192 };
  }
  if (type === "id-badge") {
    return { width: 160, height: 224 };
  }
  if (type === "offer-letter") {
    return { width: 256, height: 320 };
  }
  return { width: 0, height: 0 };
}

// --- Sub Components for different Artifacts ---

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
      {/* Hole punch */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-2 bg-canvas rounded-full shadow-inner border border-gray-100"></div>
      {/* Photo */}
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
      {/* Crumple effect via overlay */}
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
  x: number;
  y: number;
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
      animate={{ x, y, rotate: item.rotation }}
      transition={
        isDragging
          ? { x: { duration: 0 }, y: { duration: 0 } }
          : { type: "spring", damping: 18, stiffness: 180 }
      }
      whileHover={{
        scale: 1.02,
        zIndex: item.type === "diploma" ? 999 : 120,
      }}
      whileDrag={{ scale: 1.03, zIndex: 1000, cursor: "grabbing" }}
      className="absolute no-pan pointer-events-auto"
      onPointerDown={(e) => e.stopPropagation()}
      style={{ zIndex: 10 + (index % 5) }}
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
      {/* Red Pushpin */}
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
  const baseItems = useMemo(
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

  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(
    () =>
      Object.fromEntries(
        baseItems.map((item) => [item.id, { x: item.initialX, y: item.initialY }]),
      ),
  );

  const dragStartRef = useRef<Record<string, { x: number; y: number }>>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPositions(
      Object.fromEntries(
        baseItems.map((item) => [item.id, { x: item.initialX, y: item.initialY }]),
      ),
    );
  }, [resetSignal, baseItems]);

  const items = baseItems.map((item) => {
    const position = positions[item.id] ?? {
      x: item.initialX,
      y: item.initialY,
    };
    return {
      ...item,
      x: position.x,
      y: position.y,
      centerX: position.x + item.width / 2,
      centerY: position.y + item.height / 2,
    };
  });

  const handleItemDragStart = (id: string) => {
    const current = positions[id];
    if (current) {
      dragStartRef.current[id] = current;
    }
  };

  const handleItemDrag = (id: string, offsetX: number, offsetY: number) => {
    const start = dragStartRef.current[id];
    if (!start) {
      return;
    }

    setPositions((prev) => ({
      ...prev,
      [id]: {
        x: start.x + offsetX,
        y: start.y + offsetY,
      },
    }));
  };

  const handleItemDragEnd = (id: string) => {
    delete dragStartRef.current[id];
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* The Red Yarn SVG Layer */}
      <svg className="absolute w-full h-full pointer-events-none z-10 overflow-visible">
        {items.map((item, index) => {
          if (index === 0) return null;
          const prev = items[index - 1];
          // Determine path: add some slight curve or slack to the red yarn
          const midX = (prev.centerX + item.centerX) / 2;
          const midY = (prev.centerY + item.centerY) / 2 + 50; // Sag of the yarn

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

      {/* The Artifacts */}
      {items.map((item, index) => (
        <JourneyItem
          key={item.id}
          item={item}
          x={item.x}
          y={item.y}
          index={index}
          onDragStart={() => handleItemDragStart(item.id)}
          onDrag={(offsetX, offsetY) =>
            handleItemDrag(item.id, offsetX, offsetY)
          }
          onDragEnd={() => handleItemDragEnd(item.id)}
        />
      ))}
    </div>
  );
}

export default EvidenceBoard;
