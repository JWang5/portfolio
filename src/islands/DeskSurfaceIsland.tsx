import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DesktopSurface from "../components/DesktopSurface";
import LoadingScene from "../components/LoadingScene";
import type { ActiveItem } from "../types/portfolio";
import { useLampSound } from "../hooks/useLampSound";

const Lightbox = lazy(() => import("../components/Lightbox"));

export default function DeskSurfaceIsland() {
  const [activeItem, setActiveItem] = useState<ActiveItem | null>(null);
  const [isAboutMinimized, setIsAboutMinimized] = useState(false);
  const [hasMinimizedAtLeastOnce, setHasMinimizedAtLeastOnce] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);
  const [boardResetSignal, setBoardResetSignal] = useState(0);
  const playLampSound = useLampSound();

  const loadingDurationMs = 1400;
  const revealDurationMs = 700;

  const startLoadingSequence = (delayMs: number) => {
    window.setTimeout(() => {
      setIsRevealing(true);
      window.setTimeout(() => {
        setIsLoading(false);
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

    window.addEventListener("desk:reset", handleBoardReset);
    return () => {
      window.removeEventListener("desk:reset", handleBoardReset);
    };
  }, []);

  const handleAboutMinimize = () => {
    setIsAboutMinimized(true);
    setHasMinimizedAtLeastOnce(true);
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-canvas relative text-ink">
      {isLoading && (
        <LoadingScene
          isRevealing={isRevealing}
          durationMs={loadingDurationMs}
          onPointerDown={playLampSound}
        />
      )}

      <DesktopSurface
        onOpenItem={setActiveItem}
        isAboutMinimized={isAboutMinimized}
        onAboutMinimize={handleAboutMinimize}
        hasMinimizedAtLeastOnce={hasMinimizedAtLeastOnce}
        boardResetSignal={boardResetSignal}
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
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAboutMinimized(false)}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white text-ink border-2 border-red-500 px-6 py-3 rounded-full shadow-2xl font-bold font-typewriter flex items-center gap-3 hover:bg-red-50 transition-colors z-[100] cursor-pointer"
        >
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-alert" />
          <span>ABOUT ME</span>
        </motion.button>
      )}
    </div>
  );
}
