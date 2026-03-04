import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface PolaroidProps {
  initialX: number;
  initialY: number;
  rotation: number;
  title: string;
  image: string;
  onClick: () => void;
  resetSignal?: number;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export default function Polaroid({
  initialX,
  initialY,
  rotation,
  title,
  image,
  resetSignal = 0,
  onClick,
  onDragStart,
  onDragEnd,
}: PolaroidProps) {
  const isDraggingRef = useRef(false);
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
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      animate={{ x: position.x, y: position.y, rotate: rotation }}
      transition={
        isDragging
          ? { x: { duration: 0 }, y: { duration: 0 } }
          : { type: "spring", damping: 18, stiffness: 180 }
      }
      onPointerDown={(e) => e.stopPropagation()}
      onDragStart={() => {
        isDraggingRef.current = true;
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
        window.setTimeout(() => {
          isDraggingRef.current = false;
        }, 0);
        setIsDragging(false);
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
