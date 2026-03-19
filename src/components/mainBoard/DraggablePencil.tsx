import { motion, type PanInfo } from "framer-motion";
import { useState } from "react";
import { useDraggableMotion } from "../../hooks/useDraggableMotion";

interface DraggablePencilProps {
  initialX: number;
  initialY: number;
  resetSignal: number;
}

export default function DraggablePencil({
  initialX,
  initialY,
  resetSignal,
}: DraggablePencilProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { x, y, dragStartRef } = useDraggableMotion(
    initialX,
    initialY,
    resetSignal,
  );

  return (
    <motion.div
      className="no-pan absolute w-2 h-36 bg-yellow-400 rounded-sm shadow-md"
      style={{ x, y }}
      drag
      dragMomentum={false}
      whileHover={{ scale: 1.05 }}
      whileDrag={{ scale: 1.1, cursor: "grabbing", rotate: 45 }}
      animate={{ rotate: -40 }}
      transition={
        isDragging ? undefined : { type: "spring", damping: 18, stiffness: 170 }
      }
      dragElastic={0.2}
      onDragStart={() => {
        setIsDragging(true);
        dragStartRef.current = { x: x.get(), y: y.get() };
      }}
      onDrag={(_, info: PanInfo) => {
        x.set(dragStartRef.current.x + info.offset.x);
        y.set(dragStartRef.current.y + info.offset.y);
      }}
      onDragEnd={() => {
        setIsDragging(false);
      }}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="absolute top-0 w-full h-4 bg-pink-300 rounded-t-sm" />
      <div className="absolute top-4 w-full h-2 bg-gray-400" />
      <div className="absolute bottom-0 w-full h-4 translate-y-full border-l-[4px] border-r-[4px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#E1C699]" />
    </motion.div>
  );
}
