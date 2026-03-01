import React from "react";
import { motion } from "framer-motion";
import StickyNote from "./StickyNote";
import Polaroid from "./Polaroid";
import Receipt from "./Receipt";
import SkillsCard from "./SkillsCard";
import SecretStash from "./SecretStash";

interface DesktopSurfaceProps {
  containerRef: React.RefObject<HTMLDivElement>;
  onOpenItem: (item: Record<string, unknown>) => void;
}

const DesktopSurface: React.FC<DesktopSurfaceProps> = ({
  containerRef,
  onOpenItem,
}) => {
  // Use a massive virtual container to simulate infinite canvas
  const CANVAS_SIZE = 4000;

  // Center is half size
  const centerPos = CANVAS_SIZE / 2;

  return (
    <motion.div
      className="absolute top-0 left-0 paper-noisy"
      style={{
        width: CANVAS_SIZE,
        height: CANVAS_SIZE,
        // Start roughly near the center (offset by viewport half so it's centered)
        x: `calc(50vw - ${centerPos}px)`,
        y: `calc(50vh - ${centerPos}px)`,
        cursor: "grab",
      }}
      drag
      dragConstraints={containerRef}
      whileDrag={{ cursor: "grabbing" }}
    >
      {/* Central "Start Here" cluster */}
      <StickyNote
        initialX={centerPos - 50}
        initialY={centerPos - 100}
        color="sticky"
        rotation={-2}
        text={
          <>
            <span className="text-3xl font-hand block mb-2">Hi, I'm Alex.</span>
            <span className="text-2xl font-hand">Start dragging!</span>
            <div className="mt-4 text-center cursor-pointer pointer-events-none">
              👆
            </div>
          </>
        }
      />

      {/* About cluster */}
      <SkillsCard
        initialX={centerPos - 500}
        initialY={centerPos - 250}
        rotation={-1}
      />

      {/* Projects polaroids cluster */}
      <Polaroid
        initialX={centerPos + 350}
        initialY={centerPos - 150}
        rotation={3}
        title="Portfolio v1"
        image="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=400&h=400&auto=format&fit=crop"
        onClick={() => onOpenItem({ type: "project", id: "portfolio-v1" })}
      />
      <Polaroid
        initialX={centerPos + 250}
        initialY={centerPos - 300}
        rotation={-4}
        title="SaaS Dashboard"
        image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&h=400&auto=format&fit=crop"
        onClick={() => onOpenItem({ type: "project", id: "saas-dash" })}
      />

      {/* Contact Receipt */}
      <Receipt
        initialX={centerPos + 200}
        initialY={centerPos + 100}
        rotation={-2}
      />

      {/* A stray pencil */}
      <motion.div
        className="absolute w-2 h-48 bg-yellow-400 rounded-sm shadow-md"
        style={{
          left: centerPos - 200,
          top: centerPos + 200,
        }}
        drag
        dragMomentum={true}
        whileHover={{ scale: 1.05 }}
        whileDrag={{ scale: 1.1, cursor: "grabbing", rotate: 45 }}
        initial={{ rotate: -40 }}
        dragElastic={0.2}
      >
        <div className="absolute top-0 w-full h-4 bg-pink-300 rounded-t-sm" />
        <div className="absolute top-4 w-full h-2 bg-gray-400" />
        <div
          className="absolute bottom-0 w-full h-4"
          style={{
            borderLeft: "4px solid transparent",
            borderRight: "4px solid transparent",
            borderTop: "16px solid #e1c699",
            transform: "translateY(100%)",
            position: "absolute",
          }}
        >
          <div className="w-1 h-1 bg-gray-800 rounded-full absolute -top-[16px] left-[50%] -translate-x-[50%]" />
        </div>
      </motion.div>

      {/* Secret Stash area mapped elsewhere */}
      <SecretStash initialX={centerPos + 1000} initialY={centerPos - 800} />
    </motion.div>
  );
};

export default DesktopSurface;
