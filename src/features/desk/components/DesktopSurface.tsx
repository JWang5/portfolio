import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence } from "framer-motion";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import CleanDrawingButton from "./CleanDrawingButton";
import DraggablePencil from "./main-board/DraggablePencil";
import PencilDrawingLayer, {
  type CanvasPoint,
  type PencilDrawingLayerHandle,
} from "./main-board/PencilDrawingLayer";
import EvidenceBoard from "./journey/EvidenceBoard";
import NavigationHints from "./NavigationHints";
import Polaroid from "./main-board/Polaroid";
import Receipt from "./main-board/Receipt";
import SkillsCard from "./main-board/SkillsCard";
import StickyNote from "./main-board/StickyNote";
import portfolioData from "@/data/portfolio";
import type { ActiveItem } from "../types/portfolio";
import {
  CANVAS_SIZE,
  CENTER_POSITION,
  HEADER_HEIGHT,
  JOURNEY_SHIFT_X,
} from "../constants";
import useIsMobile from "../hooks/useIsMobile";
import useNavigationHintPos from "../hooks/useNavigationHintPos";
import { useCameraView } from "../hooks/useCameraView";
import type { SetTransformFn, TargetType } from "../types/layout";

const PENCIL_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><text x='4' y='25' font-size='24'>✏️</text></svg>",
)}") 7 25, auto`;
const PENCIL_DROP_OFFSET_X = 4;
const PENCIL_DROP_OFFSET_Y = 80;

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
  const drawingLayerRef = useRef<PencilDrawingLayerHandle | null>(null);
  const wrapperElementRef = useRef<HTMLDivElement | null>(null);
  const transformStateRef = useRef({
    scale: 1,
    positionX: 0,
    positionY: 0,
  });
  const isSketchingRef = useRef(false);
  const defaultPencilPosition = useMemo(
    () => ({
      x: CENTER_POSITION + portfolioData.pencil.offsetX,
      y: CENTER_POSITION + portfolioData.pencil.offsetY,
    }),
    [],
  );
  const [drawingModeResetSignal, setDrawingModeResetSignal] = useState<
    number | null
  >(null);
  const [hasDrawings, setHasDrawings] = useState(false);
  const [pencilDropPosition, setPencilDropPosition] = useState<{
    x: number;
    y: number;
    resetSignal: number;
  } | null>(null);
  const [projectZIndexes, setProjectZIndexes] = useState<
    Record<string, number>
  >({});
  const zCounter = useRef(21);
  const { journeyHint, backHint } = useNavigationHintPos();
  const isMobile = useIsMobile();
  const isDrawingMode = !isMobile && drawingModeResetSignal === boardResetSignal;
  const pencilPosition =
    pencilDropPosition?.resetSignal === boardResetSignal
      ? pencilDropPosition
      : defaultPencilPosition;

  useEffect(() => {
    if (cameraResetSignal === 0) return;

    const setTransform = setTransformRef.current;
    if (!setTransform) return;

    focusMain(setTransform);
  }, [cameraResetSignal, focusMain]);

  useEffect(() => {
    if (boardResetSignal === 0) return;
    isSketchingRef.current = false;
    drawingLayerRef.current?.reset();
  }, [boardResetSignal]);

  const toCanvasPoint = useCallback((screenPoint: {
    x: number;
    y: number;
  }): CanvasPoint | null => {
    const wrapperElement = wrapperElementRef.current;
    if (!wrapperElement) return null;

    const wrapperBounds = wrapperElement.getBoundingClientRect();
    const { scale, positionX, positionY } = transformStateRef.current;

    if (scale === 0) return null;

    return {
      x: (screenPoint.x - wrapperBounds.left - positionX) / scale,
      y: (screenPoint.y - wrapperBounds.top - positionY) / scale,
    };
  }, []);

  const handlePencilDraw = useCallback((screenPoint: {
    x: number;
    y: number;
  }) => {
    const canvasPoint = toCanvasPoint(screenPoint);
    if (!canvasPoint) return;

    drawingLayerRef.current?.extendStroke(canvasPoint);
  }, [toCanvasPoint]);

  const handlePencilDrawEnd = useCallback(() => {
    drawingLayerRef.current?.endStroke();
  }, []);

  const stopSketching = useCallback(() => {
    if (!isSketchingRef.current) return;
    isSketchingRef.current = false;
    handlePencilDrawEnd();
  }, [handlePencilDrawEnd]);

  const deactivateDrawingMode = useCallback(() => {
    stopSketching();
    setDrawingModeResetSignal(null);
  }, [stopSketching]);

  const dropPencilAtScreenPoint = useCallback((screenPoint: {
    x: number;
    y: number;
  }) => {
    const canvasPoint = toCanvasPoint(screenPoint);
    if (!canvasPoint) return;

    setPencilDropPosition({
      x: canvasPoint.x - PENCIL_DROP_OFFSET_X,
      y: canvasPoint.y - PENCIL_DROP_OFFSET_Y,
      resetSignal: boardResetSignal,
    });
  }, [boardResetSignal, toCanvasPoint]);

  const handleCanvasPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;

      event.preventDefault();
      event.stopPropagation();

      const canvasPoint = toCanvasPoint({
        x: event.clientX,
        y: event.clientY,
      });
      if (!canvasPoint) return;

      isSketchingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      drawingLayerRef.current?.beginStroke(canvasPoint);
    },
    [toCanvasPoint],
  );

  const handleCanvasPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isSketchingRef.current) return;

      event.preventDefault();
      event.stopPropagation();

      handlePencilDraw({
        x: event.clientX,
        y: event.clientY,
      });
    },
    [handlePencilDraw],
  );

  const handleCanvasPointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      stopSketching();
    },
    [stopSketching],
  );

  const handleCanvasContextMenu = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      dropPencilAtScreenPoint({
        x: event.clientX,
        y: event.clientY,
      });
      deactivateDrawingMode();
    },
    [deactivateDrawingMode, dropPencilAtScreenPoint],
  );

  const handleClearDrawings = useCallback(() => {
    isSketchingRef.current = false;
    drawingLayerRef.current?.reset();
    setHasDrawings(false);
  }, []);

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.1}
      maxScale={4}
      centerOnInit={false}
      onInit={(utils) => {
        setTransformRef.current = utils.setTransform;
        wrapperElementRef.current = utils.instance.wrapperComponent;
        transformStateRef.current = utils.state;
        focusMain(utils.setTransform, 0);
      }}
      onTransformed={(utils, state) => {
        wrapperElementRef.current = utils.instance.wrapperComponent;
        transformStateRef.current = state;
      }}
      limitToBounds={false}
      panning={{
        disabled: isDrawingMode,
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

                <PencilDrawingLayer
                  ref={drawingLayerRef}
                  onHasStrokesChange={setHasDrawings}
                />
                {isDrawingMode && (
                  <div
                    className="absolute inset-0 z-[1500]"
                    style={{ cursor: PENCIL_CURSOR }}
                    onPointerDown={handleCanvasPointerDown}
                    onPointerMove={handleCanvasPointerMove}
                    onPointerUp={handleCanvasPointerUp}
                    onPointerCancel={handleCanvasPointerUp}
                    onPointerLeave={handleCanvasPointerUp}
                    onContextMenu={handleCanvasContextMenu}
                  >
                  </div>
                )}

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

                {!isMobile && !isDrawingMode && (
                  <DraggablePencil
                    initialX={pencilPosition.x}
                    initialY={pencilPosition.y}
                    resetSignal={boardResetSignal}
                    onActivate={() => setDrawingModeResetSignal(boardResetSignal)}
                  />
                )}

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
            <AnimatePresence>
              {!isMobile && hasDrawings && (
                <CleanDrawingButton onClick={handleClearDrawings} />
              )}
            </AnimatePresence>
          </>
        );
      }}
    </TransformWrapper>
  );
}
