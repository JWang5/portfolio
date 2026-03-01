import React, { useState, useRef, useEffect } from "react";
import BusinessCardModal from "./BusinessCardModal";

interface HeaderProps {
  onZoomIn?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onZoomIn }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-canvas/60 backdrop-blur-md z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sticky flex items-center justify-center font-bold font-sans text-ink">
            JW
          </div>
          <span className="font-sans font-bold text-lg">Jiayi's Desk</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 font-sans text-sm text-gray-500">
          <a href="#projects" className="hover:text-ink transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-ink transition-colors">
            About
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative" ref={containerRef}>
            <button
              onClick={() => setIsModalOpen(!isModalOpen)}
              className="bg-sticky text-ink font-sans font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform"
            >
              Contact Me
            </button>
            <BusinessCardModal isOpen={isModalOpen} />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
