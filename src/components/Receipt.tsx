import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ReceiptProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title?: string;
  subtitle?: string;
  items?: { name: string; price: string; bold?: boolean }[];
  total?: string;
  footer?: string;
  resetSignal?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export default function Receipt({
  initialX,
  initialY,
  rotation,
  title = "RECEIPT",
  subtitle,
  items = [],
  total,
  footer,
  resetSignal = 0,
  onDragStart,
  onDragEnd,
}: ReceiptProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: initialX, y: initialY });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPosition({ x: initialX, y: initialY });
  }, [initialX, initialY, resetSignal]);

  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      animate={{ x: position.x, y: position.y, rotate: rotation }}
      transition={
        isDragging
          ? { x: { duration: 0 }, y: { duration: 0 } }
          : { type: "spring", damping: 18, stiffness: 180 }
      }
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={() => {
        setIsDragging(true);
        dragStartRef.current = position;
        onDragStart?.();
      }}
      onDrag={(_, info: PanInfo) => {
        setPosition({
          x: dragStartRef.current.x + info.offset.x,
          y: dragStartRef.current.y + info.offset.y,
        });
      }}
      onDragEnd={() => {
        setIsDragging(false);
        onDragEnd?.();
      }}
      className={`absolute w-72 font-typewriter bg-gray-50 shadow-float p-6 flex flex-col cursor-grab no-pan`}
      style={{ zIndex: 15 }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-ink z-10" />
      <div className="text-center my-6">
        <h3 className="font-stamp text-xl tracking-widest uppercase mb-1">
          {title}
        </h3>
        <p className="text-xs text-muted">{subtitle}</p>
        <p className="text-xs text-muted">ORD #88219</p>
      </div>

      <div className="border-t border-b border-dashed border-border py-4 flex-grow space-y-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`flex justify-between  text-sm ${item.bold ? "font-bold" : ""}`}
          >
            <span>{item.name}</span>
            <span>{item.price}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center font-bold text-lg mt-4 mb-8 relative">
        <span>TOTAL</span>
        <span>{total}</span>
      </div>

      <p className="text-xs text-center text-muted uppercase tracking-widest">
        {footer}
      </p>
    </motion.div>
  );
}
