import React from "react";
import { motion } from "framer-motion";

interface StickyNoteProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title?: string;
  subtitle?: string;
  icon?: string;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

const StickyNote: React.FC<StickyNoteProps> = ({
  initialX,
  initialY,
  rotation,
  title,
  subtitle,
  icon,
  onDragStart,
  onDragEnd,
}) => {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 50, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`absolute w-64 h-64 bg-sticky shadow-float p-6 flex flex-col items-center justify-center cursor-grab no-pan`}
      style={{ zIndex: 10 }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 tape-strip z-20"></div>
      <div className="text-center font-hand text-ink w-full select-none pointer-events-none">
        {title && (
          <span className="text-3xl font-hand block mb-2">{title}</span>
        )}
        {subtitle && <span className="text-2xl font-hand">{subtitle}</span>}
        {icon && (
          <div className="mt-4 text-center cursor-pointer pointer-events-none">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StickyNote;
