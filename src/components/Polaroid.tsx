import { motion } from "framer-motion";
import { useRef } from "react";

interface PolaroidProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title: string;
  image: string;
  onClick: () => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export default function Polaroid({
  initialX,
  initialY,
  rotation,
  title,
  image,
  onClick,
  onDragStart,
  onDragEnd,
}: PolaroidProps) {
  const isDraggingRef = useRef(false);

  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={() => {
        isDraggingRef.current = true;
        onDragStart?.();
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 0);
        onDragEnd?.();
      }}
      className={`group absolute w-72 h-80 bg-white shadow-float p-4 pb-16 flex flex-col items-center cursor-grab no-pan`}
      style={{ zIndex: 20 }}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 tape-strip z-20"></div>
      <div
        className="w-full h-full bg-gray-200 overflow-hidden cursor-pointer"
        onPointerDown={() => {
          // If they hold down pointer for longer than a click, it triggers drag.
          // onClick is triggered on mouse up without movement.
        }}
        onClick={() => {
          if (isDraggingRef.current) {
            return;
          }
          onClick();
        }}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0"
        />
      </div>
      <div className="absolute bottom-4 text-center font-hand text-xl text-ink">
        {title}
      </div>
    </motion.div>
  );
}
