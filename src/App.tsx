import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DesktopSurface from "./pages/DesktopSurface";
import Lightbox from "./components/Lightbox";
import Header from "./components/Header";

function App() {
  const [activeItem, setActiveItem] = useState<{
    type: string;
    id: string;
    project?: Record<string, unknown>;
  } | null>(null);
  const [isAboutMinimized, setIsAboutMinimized] = useState(false);
  const [hasMinimizedAtLeastOnce, setHasMinimizedAtLeastOnce] = useState(false);

  const handleAboutMinimize = () => {
    setIsAboutMinimized(true);
    setHasMinimizedAtLeastOnce(true);
  };

  const containerRef = useRef<HTMLDivElement>(null!);

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen overflow-hidden bg-canvas relative text-ink"
    >
      <Header />
      <DesktopSurface
        onOpenItem={setActiveItem}
        isAboutMinimized={isAboutMinimized}
        onAboutMinimize={handleAboutMinimize}
        hasMinimizedAtLeastOnce={hasMinimizedAtLeastOnce}
      />

      <AnimatePresence>
        {activeItem && (
          <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
        )}
      </AnimatePresence>

      {/* UI Controls overlay */}
      <div className="fixed bottom-6 left-6 flex space-x-2 bg-white/70 backdrop-blur-md px-4 py-2 rounded-lg border border-gray-200">
        <span className="text-sm font-typewriter text-gray-500">
          Drag to pan
        </span>
        <span className="text-sm border-l border-gray-300 pl-2 font-typewriter text-gray-500">
          Click & Drag to move items
        </span>
      </div>

      {/* About Me FAB */}
      {isAboutMinimized && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAboutMinimized(false)}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white text-ink border-2 border-red-500 px-6 py-3 rounded-full shadow-2xl font-bold font-typewriter flex items-center gap-3 hover:bg-red-50 transition-colors z-[100] cursor-pointer"
        >
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
          <span>ABOUT ME</span>
        </motion.button>
      )}
    </div>
  );
}

export default App;
