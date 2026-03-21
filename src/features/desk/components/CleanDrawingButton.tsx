import { motion } from "framer-motion";
import { Eraser } from "lucide-react";

interface CleanDrawingButtonProps {
  onClick: () => void;
}

export default function CleanDrawingButton({
  onClick,
}: CleanDrawingButtonProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.96 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onClick={onClick}
      className="absolute bottom-6 right-6 z-[90] flex items-center rounded-full text-ink shadow-float h-12 w-12 justify-center bg-paper"
    >
      <Eraser size={18} strokeWidth={2} />
    </motion.button>
  );
}
