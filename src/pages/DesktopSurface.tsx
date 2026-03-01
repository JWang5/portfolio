import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import StickyNote from "../components/StickyNote";
import Polaroid from "../components/Polaroid";
import Receipt from "../components/Receipt";
import SkillsCard from "../components/SkillsCard";
import SecretStash from "../components/SecretStash";
import EvidenceBoard from "../components/EvidenceBoard";
import NavigationHints from "../components/NavigationHints";
import portfolioData from "../data.json";

interface DesktopSurfaceProps {
  onOpenItem: (item: {
    type: string;
    id: string;
    project?: Record<string, unknown>;
  }) => void;
  isAboutMinimized: boolean;
  onAboutMinimize: () => void;
  hasMinimizedAtLeastOnce: boolean;
}

const DesktopSurface: React.FC<DesktopSurfaceProps> = ({
  onOpenItem,
  isAboutMinimized,
  onAboutMinimize,
  hasMinimizedAtLeastOnce,
}) => {
  // Use a massive virtual container to simulate infinite canvas
  const CANVAS_SIZE = 4000;
  const centerPos = CANVAS_SIZE / 2;

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.1}
      maxScale={4}
      centerOnInit={true}
      limitToBounds={false}
      panning={{
        velocityDisabled: true,
        excluded: ["no-pan"],
      }}
      wheel={{ step: 0.1 }}
    >
      <TransformComponent
        wrapperStyle={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
        contentStyle={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}
      >
        <div
          className="paper-noisy bg-canvas cursor-grab active:cursor-grabbing relative"
          style={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}
        >
          {/* Pencil-drawn Navigation Hints */}
          <NavigationHints centerPos={centerPos} />

          {/* Sticky Notes */}
          {portfolioData.stickyNotes.map((note) => (
            <StickyNote
              key={note.id}
              initialX={centerPos + note.offsetX}
              initialY={centerPos + note.offsetY}
              rotation={note.rotation}
              title={note.title}
              subtitle={note.subtitle}
              icon={note.icon}
            />
          ))}

          {/* About cluster */}
          <AnimatePresence>
            {!isAboutMinimized && (
              <SkillsCard
                initialX={centerPos - 700}
                initialY={centerPos - 250}
                rotation={-1}
                onPinClick={onAboutMinimize}
                isRestoring={hasMinimizedAtLeastOnce}
              />
            )}
          </AnimatePresence>

          {/* Projects polaroids cluster */}
          {portfolioData.projects.map((project) => (
            <Polaroid
              key={project.id}
              initialX={centerPos + project.offsetX}
              initialY={centerPos + project.offsetY}
              rotation={project.rotation}
              title={project.title}
              image={project.image}
              onClick={() =>
                onOpenItem({
                  type: "project",
                  id: project.id,
                  project: project,
                })
              }
            />
          ))}

          {/* Contact Receipt */}
          <Receipt
            initialX={centerPos + portfolioData.receipt.offsetX}
            initialY={centerPos + portfolioData.receipt.offsetY}
            rotation={portfolioData.receipt.rotation}
            name={portfolioData.receipt.name}
            ip={portfolioData.receipt.ip}
            orderNumber={portfolioData.receipt.orderNumber}
            items={portfolioData.receipt.items}
            total={portfolioData.receipt.total}
            stamp={portfolioData.receipt.stamp}
            footer={portfolioData.receipt.footer}
          />

          {/* A stray pencil */}
          <motion.div
            className="no-pan absolute w-2 h-48 bg-yellow-400 rounded-sm shadow-md"
            style={{
              left: centerPos - 200,
              top: centerPos + 200,
            }}
            drag
            dragMomentum={false}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.1, cursor: "grabbing", rotate: 45 }}
            initial={{ rotate: -40 }}
            dragElastic={0.2}
            onPointerDown={(e) => e.stopPropagation()}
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

          {/* The Journey (Evidence Board) */}
          <EvidenceBoard centerPos={centerPos} />

          {/* Secret Stash area mapped elsewhere */}
          <SecretStash initialX={centerPos + 1000} initialY={centerPos - 800} />
        </div>
      </TransformComponent>
    </TransformWrapper>
  );
};

export default DesktopSurface;
