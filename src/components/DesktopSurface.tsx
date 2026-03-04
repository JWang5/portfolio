import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import EvidenceBoard from "../components/EvidenceBoard";
import NavigationHints from "../components/NavigationHints";
import Polaroid from "../components/Polaroid";
import Receipt from "../components/Receipt";
import SkillsCard from "../components/SkillsCard";
import StickyNote from "../components/StickyNote";
import portfolioData from "../data/data.json";
import type { ActiveItem } from "../types/portfolio";

interface DesktopSurfaceProps {
  onOpenItem: (item: ActiveItem) => void;
  isAboutMinimized: boolean;
  onAboutMinimize: () => void;
  hasMinimizedAtLeastOnce: boolean;
  boardResetSignal: number;
}
/* eslint-disable @typescript-eslint/no-explicit-any */
export default function DesktopSurface({
  onOpenItem,
  isAboutMinimized,
  onAboutMinimize,
  hasMinimizedAtLeastOnce,
  boardResetSignal,
}: DesktopSurfaceProps) {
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
      x,
      y,
      width,
      height,
    };
  });

  const journeyMinX = Math.min(...journeyTargets.map((item) => item.x));
  const journeyMinY = Math.min(...journeyTargets.map((item) => item.y));
  const journeyMaxX = Math.max(
    ...journeyTargets.map((item) => item.x + item.width),
  );
  const journeyMaxY = Math.max(
    ...journeyTargets.map((item) => item.y + item.height),
  );
  const journeyTargetX = (journeyMinX + journeyMaxX) / 2;
  const journeyTargetY = (journeyMinY + journeyMaxY) / 2;

  const hintStartX = centerPos + 360;
  const hintStartY = centerPos + 250;
  const hintTargetX = journeyTargetX;
  const hintTargetY = journeyTargetY + 80;
  const hintVectorX = hintTargetX - hintStartX;
  const hintVectorY = hintTargetY - hintStartY;
  const hintVectorLength = Math.hypot(hintVectorX, hintVectorY) || 1;
  const hintLength = 200;
  const hintEndX = hintStartX + (hintVectorX / hintVectorLength) * hintLength;
  const hintEndY = hintStartY + (hintVectorY / hintVectorLength) * hintLength;

  const journeyBackX = journeyTargetX - 550;
  const journeyBackY = journeyTargetY + 200;
  const backArrowStartX = journeyBackX + 160;
  const backArrowStartY = journeyBackY - 60;
  const backArrowEndX = journeyBackX + 20;
  const backArrowEndY = journeyBackY - 20;
  const mainTargets = [
    ...portfolioData.stickyNotes.map((note) => ({
      x: centerPos + note.offsetX,
      y: centerPos + note.offsetY,
      width: 256,
      height: 256,
    })),
    ...portfolioData.projects.map((project) => ({
      x: centerPos + project.offsetX,
      y: centerPos + project.offsetY,
      width: 288,
      height: 320,
    })),
    {
      x: centerPos - 680,
      y: centerPos - 270,
      width: 320,
      height: 430,
    },
    {
      x: centerPos + portfolioData.receipt.offsetX,
      y: centerPos + portfolioData.receipt.offsetY,
      width: 288,
      height: 460,
    },
    {
      x: centerPos - 200,
      y: centerPos + 200,
      width: 8,
      height: 208,
    },
  ];
  const mainMinX = Math.min(...mainTargets.map((item) => item.x));
  const mainMinY = Math.min(...mainTargets.map((item) => item.y));
  const mainMaxX = Math.max(...mainTargets.map((item) => item.x + item.width));
  const mainMaxY = Math.max(...mainTargets.map((item) => item.y + item.height));
  const mainTargetX = (mainMinX + mainMaxX) / 2;
  const mainTargetY = (mainMinY + mainMaxY) / 2;
  const initialPencilX = centerPos - 200;
  const initialPencilY = centerPos + 200;
  const [pencilPosition, setPencilPosition] = useState({
    x: initialPencilX,
    y: initialPencilY,
  });
  const [isPencilDragging, setIsPencilDragging] = useState(false);
  const pencilDragStartRef = useRef({
    x: initialPencilX,
    y: initialPencilY,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPencilPosition({ x: initialPencilX, y: initialPencilY });
  }, [boardResetSignal, initialPencilX, initialPencilY]);

  const focusJourney = (
    setTransform: (
      newPositionX: number,
      newPositionY: number,
      newScale: number,
      animationTime?: number,
      animationType?: any,
    ) => void,
  ) => {
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;
    const headerHeight = 80;
    const viewportCenterY = viewHeight / 2 + headerHeight / 2;
    const nextScale = 1;
    const nextX = -(journeyTargetX * nextScale - viewWidth / 2);
    const nextY = -(journeyTargetY * nextScale - viewportCenterY);

    setTransform(nextX, nextY, nextScale, 800, "easeOut");
  };

  const focusMainContent = (
    setTransform: (
      newPositionX: number,
      newPositionY: number,
      newScale: number,
      animationTime?: number,
      animationType?: any,
    ) => void,
    animationTime = 800,
  ) => {
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;
    const headerHeight = 80;
    const viewportCenterY = viewHeight / 2 + headerHeight / 2;
    const topSafeGap = 20;
    const nextScale = 1;
    const nextX = -(mainTargetX * nextScale - viewWidth / 2);
    const centeredY = -(mainTargetY * nextScale - viewportCenterY);
    const safeTopY = headerHeight + topSafeGap - mainMinY * nextScale;
    const nextY = Math.max(centeredY, safeTopY);

    setTransform(nextX, nextY, nextScale, animationTime, "easeOut");
  };

  const resetView = (
    setTransform: (
      newPositionX: number,
      newPositionY: number,
      newScale: number,
      animationTime?: number,
      animationType?: any,
    ) => void,
  ) => {
    focusMainContent(setTransform, 800);
  };

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.1}
      maxScale={4}
      centerOnInit={false}
      onInit={(utils) => {
        focusMainContent(utils.setTransform, 0);
      }}
      limitToBounds={false}
      panning={{
        velocityDisabled: true,
        excluded: ["no-pan"],
      }}
      wheel={{ step: 0.1 }}
    >
      {({ setTransform }) => (
        <>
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
                  resetSignal={boardResetSignal}
                />
              ))}

              <AnimatePresence>
                {!isAboutMinimized && (
                  <SkillsCard
                    initialX={centerPos - 680}
                    initialY={centerPos - 270}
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
                  resetSignal={boardResetSignal}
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
                title={portfolioData.receipt.title}
                subtitle={portfolioData.receipt.subtitle}
                items={portfolioData.receipt.items}
                total={portfolioData.receipt.total}
                footer={portfolioData.receipt.footer}
                resetSignal={boardResetSignal}
              />

              {/* pencil */}
              <motion.div
                className="no-pan absolute w-2 h-48 bg-yellow-400 rounded-sm shadow-md"
                style={{ x: pencilPosition.x, y: pencilPosition.y }}
                drag
                dragMomentum={false}
                whileHover={{ scale: 1.05 }}
                whileDrag={{ scale: 1.1, cursor: "grabbing", rotate: 45 }}
                animate={{ x: pencilPosition.x, y: pencilPosition.y, rotate: -40 }}
                transition={
                  isPencilDragging
                    ? { x: { duration: 0 }, y: { duration: 0 } }
                    : { type: "spring", damping: 18, stiffness: 170 }
                }
                dragElastic={0.2}
                onDragStart={() => {
                  setIsPencilDragging(true);
                  pencilDragStartRef.current = pencilPosition;
                }}
                onDrag={(_, info: PanInfo) => {
                  setPencilPosition({
                    x: pencilDragStartRef.current.x + info.offset.x,
                    y: pencilDragStartRef.current.y + info.offset.y,
                  });
                }}
                onDragEnd={() => {
                  setIsPencilDragging(false);
                }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="absolute top-0 w-full h-4 bg-pink-300 rounded-t-sm" />
                <div className="absolute top-4 w-full h-2 bg-gray-400" />
                <div className="absolute bottom-0 w-full h-4 translate-y-full border-l-[4px] border-r-[4px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#E1C699]" />
              </motion.div>

              <EvidenceBoard
                centerPos={centerPos}
                resetSignal={boardResetSignal}
              />

              <NavigationHints
                startX={backArrowStartX}
                startY={backArrowStartY}
                endX={backArrowEndX}
                endY={backArrowEndY}
                label="back"
                bend={40}
                onJourneyClick={() => resetView(setTransform)}
              />

              {/* <SecretStash
              initialX={centerPos + 1000}
              initialY={centerPos - 800}
            /> */}
            </div>
          </TransformComponent>
        </>
      )}
    </TransformWrapper>
  );
}
