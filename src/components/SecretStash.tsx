import { motion } from "framer-motion";

interface SecretStashProps {
  initialX: number;
  initialY: number;
}

export default function SecretStash({ initialX, initialY }: SecretStashProps) {
  return (
    <motion.div
      className={`absolute w-48 h-48 border-2 border-dashed border-gray-300 flex items-center justify-center`}
      style={{ left: initialX, top: initialY, zIndex: 1 }}
    >
      <div className="text-center opacity-40">
        <p className="font-typewriter text-sm">Secret Stash</p>
        <span className="text-2xl mt-2 block">🎁</span>
        <p className="font-typewriter text-xs mt-2 text-muted w-32">
          You dragged something away, didn't you?
        </p>
      </div>
    </motion.div>
  );
}
