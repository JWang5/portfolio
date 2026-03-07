import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import DesktopSurface from "../components/DesktopSurface";
import LoadingScene from "../components/LoadingScene";
import type { ActiveItem } from "../types/portfolio";
import type { TargetType } from "../types/layout";

const Lightbox = lazy(() => import("../components/Lightbox"));

export default function DeskSurfaceIsland() {
  // light box item
  const [activeItem, setActiveItem] = useState<ActiveItem | null>(null);
  // minimize about me
  const [isAboutMinimized, setIsAboutMinimized] = useState(false);
  // loading view
  const [loadingStage, setLoadingStage] = useState<
    "loading" | "revealing" | "done"
  >("loading");
  // reset board signal
  const [boardResetSignal, setBoardResetSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [activeView, setActiveView] = useState<TargetType>("main");

  const loadingDurationMs = 1400;
  const revealDurationMs = 700;

  const startLoadingSequence = (delayMs: number) => {
    window.setTimeout(() => {
      setLoadingStage("revealing");
      window.setTimeout(() => {
        setLoadingStage("done");
      }, revealDurationMs);
    }, delayMs);
  };

  useEffect(() => {
    const start = Date.now();

    const finishLoading = () => {
      const remaining = Math.max(0, loadingDurationMs - (Date.now() - start));
      startLoadingSequence(remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
      return;
    }

    window.addEventListener("load", finishLoading, { once: true });
    return () => {
      window.removeEventListener("load", finishLoading);
    };
  }, []);

  useEffect(() => {
    const handleBoardReset = () => {
      setActiveItem(null);
      setBoardResetSignal((signal) => signal + 1);
    };

    const handleCameraReset = () => {
      setActiveView("main");
      setCameraResetSignal((signal) => signal + 1);
    };

    window.addEventListener("desk:reset", handleBoardReset);
    window.addEventListener("desk:reset-camera", handleCameraReset);
    return () => {
      window.removeEventListener("desk:reset", handleBoardReset);
      window.removeEventListener("desk:reset-camera", handleCameraReset);
    };
  }, []);

  const handleAboutMinimize = () => {
    setIsAboutMinimized(true);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-canvas relative text-ink">
      {loadingStage !== "done" && (
        <LoadingScene
          isRevealing={loadingStage === "revealing"}
          durationMs={loadingDurationMs}
        />
      )}

      <DesktopSurface
        onOpenItem={setActiveItem}
        isAboutMinimized={isAboutMinimized}
        onAboutMinimize={handleAboutMinimize}
        boardResetSignal={boardResetSignal}
        cameraResetSignal={cameraResetSignal}
        activeView={activeView}
        onActiveViewChange={setActiveView}
      />

      <Suspense fallback={null}>
        <AnimatePresence>
          {activeItem && (
            <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
          )}
        </AnimatePresence>
      </Suspense>

      {isAboutMinimized && (
        <motion.button
          initial={{ y: 100, x: "-50%", opacity: 0 }}
          animate={{ y: 0, x: "-50%", opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAboutMinimized(false)}
          className="fixed bottom-6 left-1/2 bg-white text-ink border-2 border-red-500 px-6 py-2 rounded-full shadow-2xl font-bold font-typewriter flex items-center gap-3 transition-colors z-[100] cursor-pointer"
        >
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-alert" />
          <span>ABOUT ME</span>
        </motion.button>
      )}
    </div>
  );
}
