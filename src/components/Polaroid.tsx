import React from "react";
import { motion } from "framer-motion";

interface PolaroidProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title: string;
  image: string;
  onClick: () => void;
}

const Polaroid: React.FC<PolaroidProps> = ({
  initialX,
  initialY,
  rotation,
  title,
  image,
  onClick,
}) => {
  return (
    <motion.div
      drag
      dragMomentum={true}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      className={`absolute w-72 h-80 bg-white shadow-float p-4 pb-16 flex flex-col items-center cursor-grab`}
      style={{ zIndex: 20 }}
    >
      <div
        className="absolute right-4 top-4 h-6 w-16 tape-strip z-20"
        style={{ transform: "rotate(5deg)" }}
      ></div>
      <div
        className="w-full h-full bg-gray-200 overflow-hidden cursor-pointer"
        onPointerDown={() => {
          // If they hold down pointer for longer than a click, it triggers drag.
          // onClick is triggered on mouse up without movement.
        }}
        onClick={onClick}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
        />
      </div>
      <div className="absolute bottom-4 text-center font-hand text-xl text-ink">
        {title}
      </div>
    </motion.div>
  );
};

export default Polaroid;
