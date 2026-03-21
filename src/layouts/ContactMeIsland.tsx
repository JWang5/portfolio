import { useEffect, useRef, useState } from "react";
import BusinessCardModal from "./BusinessCardModal";

export default function ContactMeIsland() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;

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

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isModalOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsModalOpen((open) => !open)}
        className="rounded-full bg-sticky px-3 py-2 font-sans text-xs font-semibold text-ink transition-transform hover:scale-105 md:px-6 md:py-2 md:text-base md:font-bold"
      >
        Contact Me
      </button>

      <BusinessCardModal isOpen={isModalOpen} />
    </div>
  );
}
