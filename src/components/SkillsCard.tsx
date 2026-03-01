import React from "react";
import { motion } from "framer-motion";

interface SkillsCardProps {
  initialX: number;
  initialY: number;
  rotation: number;
}

const SkillsCard: React.FC<SkillsCardProps> = ({
  initialX,
  initialY,
  rotation,
}) => {
  return (
    <motion.div
      drag
      dragMomentum={true}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      className={`absolute w-80 h-96 bg-white shadow-float p-8 border border-gray-200 cursor-grab paper-noisy`}
      style={{ zIndex: 30 }}
    >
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
          <span>Full Stack Developer based in Seattle.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Obsessed with clean UI & performant code.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Currently building: The future of web.</span>
        </li>
        <li className="flex gap-2 items-center">
          <span>&gt;</span>
          <span>Status:</span>
          <span className="bg-sticky px-2 ml-1 text-ink rounded-sm font-bold">
            Available
          </span>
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
