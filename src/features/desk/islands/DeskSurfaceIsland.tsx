import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import DesktopSurface from "../components/DesktopSurface";
import type { ActiveItem } from "../types/portfolio";
import type { TargetType } from "../types/layout";

const Lightbox = lazy(() => import("../components/Lightbox"));

export default function DeskSurfaceIsland() {
  const [activeItem, setActiveItem] = useState<ActiveItem | null>(null);
  const [isAboutMinimized, setIsAboutMinimized] = useState(false);
  const [boardResetSignal, setBoardResetSignal] = useState(0);
  const [cameraResetSignal, setCameraResetSignal] = useState(0);
  const [activeView, setActiveView] = useState<TargetType>("main");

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
    document.documentElement.dataset.deskReady = "true";
    window.dispatchEvent(new Event("desk:ready"));

    return () => {
      window.removeEventListener("desk:reset", handleBoardReset);
      window.removeEventListener("desk:reset-camera", handleCameraReset);
    };
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-canvas text-ink">
      <DesktopSurface
        onOpenItem={setActiveItem}
        isAboutMinimized={isAboutMinimized}
        onAboutMinimize={() => setIsAboutMinimized(true)}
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
          className="fixed bottom-6 left-1/2 z-[100] flex cursor-pointer items-center gap-3 rounded-full border-2 border-red-500 bg-white px-6 py-2 font-typewriter font-bold text-ink shadow-2xl transition-colors"
        >
          <div className="h-3 w-3 rounded-full bg-red-500 shadow-alert animate-pulse" />
          <span>ABOUT ME</span>
        </motion.button>
      )}
    </div>
  );
}
