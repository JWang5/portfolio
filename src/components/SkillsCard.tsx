import { motion } from "framer-motion";

interface SkillsCardProps {
  initialX: number;
  initialY: number;
  rotation: number;
  onPinClick?: () => void;
  isRestoring?: boolean;
}

export default function SkillsCard({
  initialX,
  initialY,
  rotation,
  onPinClick,
  isRestoring = false,
}: SkillsCardProps) {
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
      className={`absolute font-typewriter w-80 bg-white shadow-float p-8 border border-gray-200 paper-noisy no-pan cursor-default`}
      style={{ zIndex: 30 }}
    >
      {/* The Pin */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPinClick?.();
        }}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 z-50 cursor-pointer hover:scale-115 transition-transform active:scale-100 text-4xl"
        title="Unpin Card"
      >
        📍
      </button>
      <div className="flex justify-between items-start mb-6">
        <span className="text-muted text-xs uppercase tracking-widest">
          Index No. 029
        </span>
      </div>

      <h2 className="text-2xl font-bold mb-4">About Me</h2>

      <ul className="space-y-3 text-sm mb-4">
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Frontend Developer based in Hamburg.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Obsessed with clean UI & intuitive user experiences.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Problem-solver focused on smart, efficient solutions</span>
        </li>
      </ul>
      <div className="text-sm">
        <span>Off-hours: </span>
        <p>Find me at concerts ✨</p>
      </div>
    </motion.div>
  );
}
