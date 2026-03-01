import React from "react";
import { Search, ZoomIn } from "lucide-react";

interface HeaderProps {
  onZoomIn?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onZoomIn }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-canvas/60 backdrop-blur-md z-50 flex items-center justify-between px-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-sticky flex items-center justify-center font-bold font-sans text-ink">
          A
        </div>
        <span className="font-sans font-bold text-lg">Alex's Desk</span>
      </div>

      <nav className="hidden md:flex items-center gap-8 font-sans text-sm text-gray-500">
        <a href="#projects" className="hover:text-ink transition-colors">
          Projects
        </a>
        <a href="#about" className="hover:text-ink transition-colors">
          About
        </a>
        <a href="#contact" className="hover:text-ink transition-colors">
          Contact
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <button
          className="p-2 text-gray-500 hover:text-ink transition-colors rounded-full hover:bg-gray-200/50"
          aria-label="Search"
        >
          <Search size={20} />
        </button>
        <button
          onClick={onZoomIn}
          className="p-2 text-gray-500 hover:text-ink transition-colors rounded-full hover:bg-gray-200/50 mr-2"
          aria-label="Zoom in"
        >
          <ZoomIn size={20} />
        </button>

        <button className="bg-sticky text-ink font-sans font-bold py-2 px-6 rounded-full hover:scale-105 transition-transform">
          Hire Me
        </button>
      </div>
    </header>
  );
};

export default Header;
