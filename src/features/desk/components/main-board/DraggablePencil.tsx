import { motion, type PanInfo } from "framer-motion";
import { useRef, useState } from "react";
import { useDraggableMotion } from "../../hooks/useDraggableMotion";

interface DraggablePencilProps {
  initialX: number;
  initialY: number;
  resetSignal: number;
  isDrawingMode?: boolean;
  onActivate?: () => void;
}

export default function DraggablePencil({
  initialX,
  initialY,
  resetSignal,
  isDrawingMode = false,
  onActivate,
}: DraggablePencilProps) {
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const { x, y, dragStartRef } = useDraggableMotion(
    initialX,
    initialY,
    resetSignal,
  );

  return (
    <motion.div
      className="group no-pan absolute h-36 w-2"
      style={{ x, y, zIndex: isDragging ? 2000 : 25 }}
      drag={!isDrawingMode}
      dragMomentum={false}
      whileHover={{ scale: 1.05 }}
      transition={
        isDragging ? undefined : { type: "spring", damping: 18, stiffness: 170 }
      }
      dragElastic={0.2}
      onDragStart={() => {
        isDraggingRef.current = true;
        setIsDragging(true);
        dragStartRef.current = { x: x.get(), y: y.get() };
      }}
      onDrag={(_, info: PanInfo) => {
        x.set(dragStartRef.current.x + info.offset.x);
        y.set(dragStartRef.current.y + info.offset.y);
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 0);
        setIsDragging(false);
      }}
      onClick={() => {
        if (isDraggingRef.current) return;
        onActivate?.();
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        className={`pointer-events-none absolute z-20 hidden w-48 -translate-x-full overflow-hidden rounded-2xl border border-gray-200 bg-white/70 px-2 py-2 text-left shadow-[0_18px_45px_rgba(15,23,42,0.18)] backdrop-blur-md md:block md:transition-opacity md:duration-150 md:opacity-0 ${
          isDragging ? "md:opacity-0" : "md:group-hover:opacity-100"
        }`}
      >
        <div className="absolute" />
          <p className="mt-1 text-sm text-muted">
            Click to start drawing :) 
            Right click to put it back.
          </p>
      </div>
      <motion.div
        className="absolute inset-0 z-10 origin-center rounded-sm bg-yellow-400 shadow-md"
        animate={{ rotate: -40 }}
        transition={
          isDragging
            ? { duration: 0.12, ease: "easeOut" }
            : { type: "spring", damping: 18, stiffness: 170 }
        }
      >
        <div className="absolute top-0 h-4 w-full rounded-t-sm bg-pink-300" />
        <div className="absolute top-4 w-full h-2 bg-gray-400" />
        <div className="absolute bottom-0 w-full h-4 translate-y-full border-l-[4px] border-r-[4px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#E1C699]" />
      </motion.div>
    </motion.div>
  );
}
