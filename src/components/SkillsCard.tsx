import React from "react";
import { motion } from "framer-motion";

interface SkillsCardProps {
  initialX: number;
  initialY: number;
  rotation: number;
  onPinClick?: () => void;
  isRestoring?: boolean;
}

const SkillsCard: React.FC<SkillsCardProps> = ({
  initialX,
  initialY,
  rotation,
  onPinClick,
  isRestoring = false,
}) => {
  return (
    <motion.div
      initial={
        isRestoring
          ? {
              x: initialX,
              y: initialY + 600,
              rotate: rotation - 10,
              opacity: 0,
            }
          : { x: initialX, y: initialY, rotate: rotation, opacity: 1 }
      }
      animate={{ x: initialX, y: initialY, rotate: rotation, opacity: 1 }}
      exit={{
        y: initialY + 800,
        opacity: 0,
        scale: 0.8,
        rotate: 20,
        transition: { duration: 0.5, ease: "backIn" },
      }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      onPointerDown={(e) => e.stopPropagation()}
      className={`absolute w-80 h-96 bg-white shadow-float p-8 border border-gray-200 paper-noisy no-pan cursor-default`}
      style={{ zIndex: 30 }}
    >
      {/* The Pin */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPinClick?.();
        }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 z-50 cursor-pointer hover:scale-125 transition-transform active:scale-95 text-4xl"
        title="Unpin Card"
      >
        📍
      </button>
      <div className="flex justify-between items-start mb-6">
        <span className="text-gray-400 font-typewriter text-xs uppercase tracking-widest">
          Index No. 042
        </span>
        <div className="w-4 h-4 rounded-full border border-gray-300"></div>
      </div>

      <h2 className="text-2xl font-sans font-bold mb-4">About Me</h2>

      <ul className="space-y-3 font-typewriter text-sm">
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Full Stack Developer based in Hamburg.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Obsessed with clean UI & performant code.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Currently building: The future of web.</span>
        </li>
      </ul>

      <div className="mt-8 flex gap-3">
        <button className="px-4 py-2 border border-gray-300 rounded font-typewriter text-xs hover:bg-gray-100 transition-colors cursor-pointer">
          PROFILE
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded font-typewriter text-xs hover:bg-gray-100 transition-colors cursor-pointer">
          CV
        </button>
      </div>

      <div className="absolute right-8 top-8 w-16 h-16 border border-gray-200 rounded-full opacity-50"></div>
    </motion.div>
  );
};

export default SkillsCard;
