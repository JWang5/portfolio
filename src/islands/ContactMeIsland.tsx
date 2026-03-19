import { useEffect, useRef, useState } from "react";
import BusinessCardModal from "../components/BusinessCardModal";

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
        className="bg-sticky text-ink font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform"
      >
        Contact Me
      </button>

      <BusinessCardModal isOpen={isModalOpen} />
    </div>
  );
}
