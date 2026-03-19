import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import DraggablePencil from "./mainBoard/DraggablePencil";
import EvidenceBoard from "./journey/EvidenceBoard";
import NavigationHints from "./NavigationHints";
import Polaroid from "./mainBoard/Polaroid";
import Receipt from "./mainBoard/Receipt";
import SkillsCard from "./mainBoard/SkillsCard";
import StickyNote from "./mainBoard/StickyNote";
import portfolioData from "../data/data.json";
import type { ActiveItem } from "../types/portfolio";
import {
  CANVAS_SIZE,
  CENTER_POSITION,
  HEADER_HEIGHT,
  JOURNEY_SHIFT_X,
} from "../data/constants";
import useNavigationHintPos from "../hooks/useNavigationHintPos";
import { useCameraView } from "../hooks/useCameraView";
import type { SetTransformFn, TargetType } from "../types/layout";

interface DesktopSurfaceProps {
  onOpenItem: (item: ActiveItem) => void;
  isAboutMinimized: boolean;
  onAboutMinimize: () => void;
  boardResetSignal: number;
  cameraResetSignal: number;
  activeView: TargetType;
  onActiveViewChange: (view: TargetType) => void;
}

function CameraViewportSync({
  activeView,
  focusMain,
  focusJourney,
  setTransformRef,
}: {
  activeView: TargetType;
  focusMain: (setTransform: SetTransformFn, animationTime?: number) => void;
  focusJourney: (setTransform: SetTransformFn, animationTime?: number) => void;
  setTransformRef: {
    current: SetTransformFn | null;
  };
}) {
  useEffect(() => {
    const syncCamera = () => {
      const setTransform = setTransformRef.current;
      if (!setTransform) return;

      if (activeView === "journey") {
        focusJourney(setTransform, 0);
        return;
      }

      focusMain(setTransform, 0);
    };

    syncCamera();
    window.addEventListener("resize", syncCamera);

    return () => {
      window.removeEventListener("resize", syncCamera);
    };
  }, [activeView, focusJourney, focusMain, setTransformRef]);

  return null;
}

export default function DesktopSurface({
  onOpenItem,
  isAboutMinimized,
  onAboutMinimize,
  boardResetSignal,
  cameraResetSignal,
  activeView,
  onActiveViewChange,
}: DesktopSurfaceProps) {
  const { focusBoard: focusMain } = useCameraView("main", 0, HEADER_HEIGHT);
  const { focusBoard: focusJourney } = useCameraView(
    "journey",
    JOURNEY_SHIFT_X,
  );
  const setTransformRef = useRef<SetTransformFn | null>(null);
  const [projectZIndexes, setProjectZIndexes] = useState<
    Record<string, number>
  >({});
  const zCounter = useRef(21);
  const { journeyHint } = useNavigationHintPos();
  const { backHint } = useNavigationHintPos();

  useEffect(() => {
    if (cameraResetSignal === 0) return;

    const setTransform = setTransformRef.current;
    if (!setTransform) return;

    focusMain(setTransform);
  }, [cameraResetSignal, focusMain]);

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.1}
      maxScale={4}
      centerOnInit={false}
      onInit={(utils) => {
        setTransformRef.current = utils.setTransform;
        focusMain(utils.setTransform, 0);
      }}
      limitToBounds={false}
      panning={{
        velocityDisabled: true,
        excluded: ["no-pan"],
      }}
      wheel={{ step: 0.1 }}
      onPanningStart={() => document.body.classList.add("is-panning")}
      onPanningStop={() => document.body.classList.remove("is-panning")}
    >
      {({ setTransform }) => {
        setTransformRef.current = setTransform;

        return (
          <>
            <CameraViewportSync
              activeView={activeView}
              focusMain={focusMain}
              focusJourney={focusJourney}
              setTransformRef={setTransformRef}
            />
            <TransformComponent
              wrapperStyle={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                cursor: "grab",
              }}
              contentStyle={{
                width: CANVAS_SIZE,
                height: CANVAS_SIZE,
                position: "relative",
                display: "block",
              }}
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
                    onActiveViewChange("journey");
                    focusJourney(setTransform);
                  }}
                />

                {portfolioData.stickyNotes.map((note) => (
                  <StickyNote
                    key={note.id}
                    data={note}
                    initialX={CENTER_POSITION + note.offsetX}
                    initialY={CENTER_POSITION + note.offsetY}
                    resetSignal={boardResetSignal}
                  />
                ))}

                <AnimatePresence>
                  {!isAboutMinimized && (
                    <SkillsCard
                      initialX={
                        CENTER_POSITION + portfolioData.skillCard.offsetX
                      }
                      initialY={
                        CENTER_POSITION + portfolioData.skillCard.offsetY
                      }
                      rotation={portfolioData.skillCard.rotation}
                      onPinClick={onAboutMinimize}
                      isRestoring={!isAboutMinimized}
                    />
                  )}
                </AnimatePresence>

                {portfolioData.projects.map((project) => (
                  <Polaroid
                    key={project.id}
                    data={project}
                    initialX={CENTER_POSITION + project.offsetX}
                    initialY={CENTER_POSITION + project.offsetY}
                    resetSignal={boardResetSignal}
                    zIndex={projectZIndexes[project.id] ?? 20}
                    onDragStart={() =>
                      setProjectZIndexes((prev) => ({
                        ...prev,
                        [project.id]: zCounter.current++,
                      }))
                    }
                    onDragEnd={() =>
                      setProjectZIndexes((prev) => ({
                        ...prev,
                        [project.id]: zCounter.current++,
                      }))
                    }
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
                  data={portfolioData.receipt}
                  initialX={CENTER_POSITION + portfolioData.receipt.offsetX}
                  initialY={CENTER_POSITION + portfolioData.receipt.offsetY}
                  resetSignal={boardResetSignal}
                />

                <DraggablePencil
                  initialX={CENTER_POSITION + portfolioData.pencil.offsetX}
                  initialY={CENTER_POSITION + portfolioData.pencil.offsetY}
                  resetSignal={boardResetSignal}
                />

                <EvidenceBoard
                  centerPos={CENTER_POSITION}
                  resetSignal={boardResetSignal}
                  setTransform={setTransform}
                />

                <NavigationHints
                  startX={backHint.startX}
                  startY={backHint.startY}
                  endX={backHint.endX}
                  endY={backHint.endY}
                  label="back"
                  bend={40}
                  onJourneyClick={() => {
                    onActiveViewChange("main");
                    focusMain(setTransform);
                  }}
                />
              </div>
            </TransformComponent>
          </>
        );
      }}
    </TransformWrapper>
  );
}
