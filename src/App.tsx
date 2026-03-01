import { useRef, useState } from "react";
import DesktopSurface from "./components/DesktopSurface";
import Lightbox from "./components/Lightbox";
import Header from "./components/Header";

function App() {
  const [activeItem, setActiveItem] = useState<{
    type: string;
    id: string;
    content?: Record<string, unknown>;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null!);

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen overflow-hidden bg-canvas relative cursor-grab active:cursor-grabbing text-ink pt-20"
    >
      <Header />
      <DesktopSurface containerRef={containerRef} onOpenItem={setActiveItem} />

      {activeItem && (
        <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
      )}

      {/* UI Controls overlay */}
      <div className="fixed bottom-6 left-6 flex space-x-2 bg-white/70 backdrop-blur-md px-4 py-2 rounded-lg border border-gray-200">
        <span className="text-sm font-typewriter text-gray-500">
          Drag to pan
        </span>
        <span className="text-sm border-l border-gray-300 pl-2 font-typewriter text-gray-500">
          Click & Drag to move items
        </span>
      </div>
    </div>
  );
}

export default App;
