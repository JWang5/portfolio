import React from "react";
import { motion } from "framer-motion";

interface LightboxProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: { type: string; id: string; project?: Record<string, any> };
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      style={{ perspective: "1500px" }}
      onClick={onClose}
    >
      {/* The Manila Folder */}
      <motion.div
        initial={{ rotateX: -90, opacity: 0, originX: 0.5, originY: 0.5 }}
        animate={{ rotateX: 0, opacity: 1 }}
        exit={{ rotateX: 90, opacity: 0, transition: { duration: 0.3 } }}
        transition={{ type: "spring", damping: 20, stiffness: 150 }}
        className="relative w-full max-w-5xl h-[85vh] mt-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Folder Tab */}
        <div
          className="absolute -top-10 left-12 w-48 h-12 bg-folder rounded-t-xl border-t border-l border-r border-black/10 flex items-center justify-center shadow-inner paper-noisy"
          style={{ borderBottom: "none", zIndex: -1 }}
        >
          <span className="font-stamp text-alert text-lg uppercase tracking-widest rotate-[-2deg]">
            CONFIDENTIAL
          </span>
        </div>

        {/* Main Folder Body */}
        <div className="w-full h-full bg-folder rounded-lg shadow-2xl p-2 paper-noisy border border-black/10 flex flex-col relative">
          {/* Close Button (Masking Tape) */}
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 w-24 h-10 flex items-center justify-center tape-strip hover:bg-tape/80 hover:scale-105 transition-transform z-50 rotate-3 cursor-pointer shadow-sm"
            aria-label="Close"
          >
            <span className="font-hand text-ink/80 text-xl font-bold select-none">
              Close
            </span>
          </button>

          {/* Content Area Inside Folder */}
          {item.project && (
            <div className="flex-1 w-full bg-paper shadow-inner rounded p-8 flex flex-col md:flex-row gap-8 overflow-y-auto mix-blend-multiply border border-black/5">
              {/* Left: Project Image */}
              <div className="w-full md:w-1/2 flex flex-col pt-4">
                <div className="relative w-full aspect-square bg-gray-200 shadow-md border-[6px] border-white rotate-[-1deg] overflow-hidden group">
                  <img
                    src={item.project.image}
                    alt={item.project.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute top-0 right-0 w-12 h-4 tape-strip rotate-[15deg] translate-x-2 -translate-y-1"></div>
                </div>

                {/* Stamp Links */}
                <div className="flex gap-6 mt-8 justify-center">
                  {item.project.liveDemoUrl && (
                    <a
                      href={item.project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-stamp text-blueInk text-xl uppercase border-4 border-blueInk px-4 py-2 rotate-[-3deg] hover:bg-blueInk/10 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                  {item.project.githubUrl && (
                    <a
                      href={item.project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-stamp text-ink/80 text-xl uppercase border-4 border-ink/80 px-4 py-2 rotate-[2deg] hover:bg-ink/10 transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Typed Report */}
              <div className="w-full md:w-1/2 flex flex-col">
                {/* Report Header */}
                <div className="border-b-2 border-black/20 pb-4 mb-6 relative">
                  <p className="font-typewriter text-xs text-gray-500 uppercase tracking-widest mb-2">
                    Project Report No. {item.id}
                  </p>
                  <h2 className="text-4xl font-typewriter font-bold uppercase underline underline-offset-4 decoration-2">
                    {item.project.title}
                  </h2>
                  <br />
                  <p className="font-typewriter text-sm font-bold mt-2">
                    SUBJECT: Case Study Review
                  </p>
                </div>

                {/* Body Text */}
                <div className="font-typewriter text-ink/90 text-sm md:text-base leading-relaxed space-y-6">
                  <div>
                    <h3 className="uppercase font-bold border-b border-black/10 inline-block mb-2 text-xs text-ink bg-sticky/50">
                      1. Problem
                    </h3>
                    <p className="pl-2 border-l-2 border-alert/50">
                      {item.project.problem}
                    </p>
                  </div>

                  <div>
                    <h3 className="uppercase font-bold border-b border-black/10 inline-block mb-2 text-xs text-ink bg-sticky/50">
                      2. Solution
                    </h3>
                    <p className="pl-2 border-l-2 border-blueInk/50">
                      {item.project.solution}
                    </p>
                  </div>

                  <div>
                    <h3 className="uppercase font-bold border-b border-black/10 inline-block mb-2 text-xs text-ink bg-sticky/50">
                      3. Stack
                    </h3>
                    <ul className="pl-2 space-y-1">
                      {item.project.stack?.map((tech: string, i: number) => (
                        <li key={i} className="flex gap-2 items-center">
                          <span className="text-alert font-bold">*</span> {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Lightbox;
