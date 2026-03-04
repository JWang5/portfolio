import { AnimatePresence } from "framer-motion";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import DraggablePencil from "./DraggablePencil";
import EvidenceBoard from "./EvidenceBoard";
import NavigationHints from "./NavigationHints";
import Polaroid from "./Polaroid";
import Receipt from "./Receipt";
import SkillsCard from "./SkillsCard";
import StickyNote from "./StickyNote";
import portfolioData from "../data/data.json";
import type { ActiveItem } from "../types/portfolio";
import { useDesktopSurfaceLayout } from "../hooks/useDesktopSurfaceLayout";

interface DesktopSurfaceProps {
  onOpenItem: (item: ActiveItem) => void;
  isAboutMinimized: boolean;
  onAboutMinimize: () => void;
  hasMinimizedAtLeastOnce: boolean;
  boardResetSignal: number;
}
export default function DesktopSurface({
  onOpenItem,
  isAboutMinimized,
  onAboutMinimize,
  hasMinimizedAtLeastOnce,
  boardResetSignal,
}: DesktopSurfaceProps) {
  const {
    CANVAS_SIZE,
    centerPos,
    journeyHint,
    backHint,
    focusJourney,
    focusMainContent,
    resetView,
  } = useDesktopSurfaceLayout();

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
                startX={journeyHint.startX}
                startY={journeyHint.startY}
                endX={journeyHint.endX}
                endY={journeyHint.endY}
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

              <DraggablePencil
                initialX={centerPos - 200}
                initialY={centerPos + 200}
                resetSignal={boardResetSignal}
              />

              <EvidenceBoard
                centerPos={centerPos}
                resetSignal={boardResetSignal}
              />

              <NavigationHints
                startX={backHint.startX}
                startY={backHint.startY}
                endX={backHint.endX}
                endY={backHint.endY}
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
