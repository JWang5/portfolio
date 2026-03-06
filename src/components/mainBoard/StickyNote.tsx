import { motion, type PanInfo } from "framer-motion";
import { useState } from "react";
import { useDraggableMotion } from "../../hooks/useDraggableMotion";

interface StickyNoteProps {
  data: StickyNoteData;
  initialX: number;
  initialY: number;
  resetSignal?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

interface StickyNoteData {
  rotation: number;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function StickyNote({
  data: { rotation, title, subtitle, icon },
  initialX,
  initialY,
  resetSignal = 0,
  onDragStart,
  onDragEnd,
}: StickyNoteProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { x, y, dragStartRef } = useDraggableMotion(
    initialX,
    initialY,
    resetSignal,
  );

  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 50, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      animate={{ rotate: rotation }}
      transition={
        isDragging ? undefined : { type: "spring", damping: 18, stiffness: 180 }
      }
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={() => {
        setIsDragging(true);
        dragStartRef.current = { x: x.get(), y: y.get() };
        onDragStart?.();
      }}
      onDrag={(_, info: PanInfo) => {
        x.set(dragStartRef.current.x + info.offset.x);
        y.set(dragStartRef.current.y + info.offset.y);
      }}
      onDragEnd={() => {
        setIsDragging(false);
        onDragEnd?.();
      }}
      className={`absolute w-64 h-64 font-hand bg-sticky shadow-float p-6 flex flex-col items-center justify-center cursor-grab no-pan`}
      style={{ x, y, zIndex: 10 }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 tape-strip z-20"></div>
      <div className="text-center text-ink w-full select-none pointer-events-none">
        {title && <span className="text-3xl block mb-2">{title}</span>}
        {subtitle && <span className="text-2xl">{subtitle}</span>}
        {icon && (
          <div className="mt-4 text-center cursor-pointer pointer-events-none">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
