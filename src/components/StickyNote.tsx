import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StickyNoteProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title?: string;
  subtitle?: string;
  icon?: string;
  resetSignal?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export default function StickyNote({
  initialX,
  initialY,
  rotation,
  title,
  subtitle,
  icon,
  resetSignal = 0,
  onDragStart,
  onDragEnd,
}: StickyNoteProps) {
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
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 50, rotate: 0 }}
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
      className={`absolute w-64 h-64 font-hand bg-sticky shadow-float p-6 flex flex-col items-center justify-center cursor-grab no-pan`}
      style={{ zIndex: 10 }}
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
