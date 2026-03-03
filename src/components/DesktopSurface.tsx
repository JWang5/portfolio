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
import type { ActiveItem } from "../types/portfolio";

interface DesktopSurfaceProps {
  onOpenItem: (item: ActiveItem) => void;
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
  const CANVAS_SIZE = 4000;
  const centerPos = CANVAS_SIZE / 2;

  const journeyTargets = portfolioData.journey.map((item) => {
    const x = centerPos + item.offsetX;
    const y = centerPos + item.offsetY;

    let width = 0;
    let height = 0;
    if (item.type === "diploma") {
      width = 288;
      height = 192;
    } else if (item.type === "id-badge") {
      width = 160;
      height = 224;
    } else if (item.type === "offer-letter") {
      width = 256;
      height = 320;
    }

    return {
      centerX: x + width / 2,
      centerY: y + height / 2,
    };
  });

  const journeyCenter = journeyTargets.reduce(
    (acc, item) => ({
      x: acc.x + item.centerX,
      y: acc.y + item.centerY,
    }),
    { x: 0, y: 0 },
  );

  const journeyTargetX = journeyCenter.x / journeyTargets.length;
  const journeyTargetY = journeyCenter.y / journeyTargets.length;

  const hintStartX = centerPos + 360;
  const hintStartY = centerPos + 320;
  const hintTargetX = journeyTargetX;
  const hintTargetY = journeyTargetY + 80;
  const hintVectorX = hintTargetX - hintStartX;
  const hintVectorY = hintTargetY - hintStartY;
  const hintVectorLength = Math.hypot(hintVectorX, hintVectorY) || 1;
  const hintLength = 200;
  const hintEndX = hintStartX + (hintVectorX / hintVectorLength) * hintLength;
  const hintEndY = hintStartY + (hintVectorY / hintVectorLength) * hintLength;

  const journeyBackX = journeyTargetX - 520;
  const journeyBackY = journeyTargetY + 260;
  const backArrowStartX = journeyBackX + 160;
  const backArrowStartY = journeyBackY - 60;
  const backArrowEndX = journeyBackX + 20;
  const backArrowEndY = journeyBackY - 20;

  const focusJourney = (
    setTransform: (
      newPositionX: number,
      newPositionY: number,
      newScale: number,
      animationTime?: number,
      animationType?:
        | "easeOut"
        | "linear"
        | "easeInQuad"
        | "easeOutQuad"
        | "easeInOutQuad"
        | "easeInCubic"
        | "easeOutCubic"
        | "easeInOutCubic"
        | "easeInQuart"
        | "easeOutQuart"
        | "easeInOutQuart"
        | "easeInQuint"
        | "easeOutQuint"
        | "easeInOutQuint",
    ) => void,
  ) => {
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;
    const nextScale = 1;
    const nextX = -(journeyTargetX * nextScale - viewWidth / 2);
    const nextY = -(journeyTargetY * nextScale - viewHeight / 2);

    setTransform(nextX, nextY, nextScale, 800, "easeOut");
  };

  const resetView = (
    setTransform: (
      newPositionX: number,
      newPositionY: number,
      newScale: number,
      animationTime?: number,
      animationType?:
        | "easeOut"
        | "linear"
        | "easeInQuad"
        | "easeOutQuad"
        | "easeInOutQuad"
        | "easeInCubic"
        | "easeOutCubic"
        | "easeInOutCubic"
        | "easeInQuart"
        | "easeOutQuart"
        | "easeInOutQuart"
        | "easeInQuint"
        | "easeOutQuint"
        | "easeInOutQuint",
    ) => void,
  ) => {
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;
    const nextScale = 1;
    const nextX = -(centerPos * nextScale - viewWidth / 2);
    const nextY = -(centerPos * nextScale - viewHeight / 2);

    setTransform(nextX, nextY, nextScale, 800, "easeOut");
  };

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
      {({ setTransform }) => (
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
            <NavigationHints
              startX={hintStartX}
              startY={hintStartY}
              endX={hintEndX}
              endY={hintEndY}
              label="my journey"
              bend={60}
              onJourneyClick={() => {
                focusJourney(setTransform);
              }}
            />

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
                    project,
                  })
                }
              />
            ))}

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
              <div className="absolute bottom-0 w-full h-4 translate-y-full border-l-[4px] border-r-[4px] border-t-[16px] border-l-transparent border-r-transparent border-t-pencilTip">
                <div className="w-1 h-1 bg-gray-800 rounded-full absolute -top-[16px] left-[50%] -translate-x-[50%]" />
              </div>
            </motion.div>

            <EvidenceBoard centerPos={centerPos} />

            <NavigationHints
              startX={backArrowStartX}
              startY={backArrowStartY}
              endX={backArrowEndX}
              endY={backArrowEndY}
              label="back"
              bend={40}
              onJourneyClick={() => resetView(setTransform)}
            />

            <SecretStash
              initialX={centerPos + 1000}
              initialY={centerPos - 800}
            />
          </div>
        </TransformComponent>
      )}
    </TransformWrapper>
  );
};

export default DesktopSurface;
