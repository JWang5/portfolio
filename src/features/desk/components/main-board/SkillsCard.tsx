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
      className="absolute font-typewriter w-80 bg-white shadow-float p-8 border border-gray-200 paper-noisy no-pan cursor-not-allowed"
      style={{ zIndex: 30 }}
    >
      <div className="absolute -top-6 left-1/2 z-50 -translate-x-1/2 group">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPinClick?.();
          }}
          className="relative h-12 w-12 cursor-pointer text-4xl transition-transform hover:scale-115 active:scale-100"
          aria-label="Unpin Card"
        >
          <span aria-hidden="true">📍</span>
        </button>
        <div className="pointer-events-none absolute left-1/2 top-[60%] hidden -translate-x-1/2 overflow-hidden rounded-xl border border-gray-200 bg-white/70 px-3 py-1.5 text-center shadow-[0_10px_24px_rgba(15,23,42,0.14)] backdrop-blur-md md:block md:opacity-0 md:transition-opacity md:duration-150 md:group-hover:opacity-100">
          <div className="relative whitespace-nowrap text-sm text-muted">
            Unpin Card
          </div>
        </div>
      </div>

      <div className="flex justify-between items-start mb-6">
        <span className="text-muted text-xs uppercase tracking-widest">
          Index No. 029
        </span>
      </div>

      <h2 className="text-2xl font-bold mb-4">About Me</h2>

      <ul className="space-y-3 text-sm mb-4">
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Software developer based in Hamburg, Germany.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Obsessed with clean UI & intuitive user experiences.</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Problem-solver focused on smart, efficient solutions</span>
        </li>
        <li className="flex gap-2">
          <span>&gt;</span>
          <span>Team-oriented, collaborative mindset.</span>
        </li>
      </ul>
      <div className="text-sm">
        <span>Off-hours: </span>
        <p>Find me at concerts ✨</p>
      </div>
    </motion.div>
  );
}
