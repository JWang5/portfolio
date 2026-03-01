import React from "react";
import { motion } from "framer-motion";

interface StickyNoteProps {
  initialX: number;
  initialY: number;
  rotation: number;
  color?: string;
  text: React.ReactNode;
}

const StickyNote: React.FC<StickyNoteProps> = ({
  initialX,
  initialY,
  rotation,
  text,
}) => {
  return (
    <motion.div
      drag
      dragMomentum={true}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 50, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      className={`absolute w-64 h-64 bg-sticky shadow-float p-6 flex items-center justify-center cursor-grab`}
      style={{ zIndex: 10 }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 tape-strip z-20"></div>
      <div className="text-center font-hand text-ink w-full select-none pointer-events-none">
        {text}
      </div>
    </motion.div>
  );
};

export default StickyNote;
