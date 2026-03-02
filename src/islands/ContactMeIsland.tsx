import { lazy, Suspense, useEffect, useRef, useState } from "react";

const BusinessCardModal = lazy(() => import("../components/BusinessCardModal"));

export default function ContactMeIsland() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasLoadedModal, setHasLoadedModal] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isModalOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => {
          setHasLoadedModal(true);
          setIsModalOpen((open) => !open);
        }}
        className="bg-sticky text-ink font-sans font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform"
      >
        Contact Me
      </button>

      {hasLoadedModal && (
        <Suspense fallback={null}>
          <BusinessCardModal isOpen={isModalOpen} />
        </Suspense>
      )}
    </div>
  );
}
