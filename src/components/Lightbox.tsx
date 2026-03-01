import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LightboxProps {
  item: { type: string; id: string; content?: Record<string, unknown> };
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ item, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative bg-canvas w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl rounded-sm p-8 flex flex-col paper-noisy"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Tape strip 'X' to close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer group z-50"
          >
            <div className="absolute w-10 h-3 tape-strip rotate-45 group-hover:bg-red-400/50 transition-colors"></div>
            <div className="absolute w-10 h-3 tape-strip -rotate-45 group-hover:bg-red-400/50 transition-colors"></div>
          </button>

          <div className="flex-grow">
            {item.id === "portfolio-v1" ? (
              <div className="space-y-6">
                <h2 className="text-4xl font-sans font-bold">
                  Portfolio v1{" "}
                  <span className="font-hand text-blue-500 text-2xl ml-4">
                    (Legacy)
                  </span>
                </h2>
                <div className="w-full h-64 bg-gray-300 relative overflow-hidden flex items-center justify-center border border-gray-200 shadow-sm">
                  <span className="font-typewriter text-gray-500">
                    Image Placeholder
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-8 text-ink font-typewriter text-sm">
                  <div className="col-span-2 space-y-4">
                    <h3 className="uppercase font-bold tracking-widest border-b border-gray-300 pb-2">
                      The Case Study
                    </h3>
                    <p className="leading-relaxed font-sans text-base">
                      This was my first attempt at building a robust React
                      portfolio. I focused on clean architecture and responsive
                      design. However, it felt too rigid and corporate. That's
                      why I'm building this current "Desk" version—to inject
                      more personality.
                    </p>
                    <p className="leading-relaxed font-sans text-base">
                      Tech stack included React, CSS Modules, and a custom
                      Webpack config.
                    </p>
                  </div>
                  <div className="space-y-4 bg-yellow-100 p-4 shadow-sm -rotate-1">
                    <h3 className="uppercase font-bold tracking-widest border-b border-yellow-300 pb-2">
                      Tech Details
                    </h3>
                    <ul className="space-y-2">
                      <li>&gt; React 17</li>
                      <li>&gt; Framer Motion</li>
                      <li>&gt; Vercel</li>
                    </ul>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-4 text-blue-600 underline hover:text-blue-800 font-hand text-xl"
                    >
                      View Source -{">"}
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <h2 className="text-4xl font-sans font-bold">
                  SaaS Dashboard{" "}
                  <span className="font-stamp text-red-500 text-sm align-top ml-4 uppercase rotate-[-5deg] inline-block border-2 border-red-500 p-1">
                    Confidential
                  </span>
                </h2>
                <div className="w-full h-64 bg-gray-300 relative overflow-hidden flex items-center justify-center border border-gray-200 shadow-sm">
                  <span className="font-typewriter text-gray-500">
                    Analytics Graph Placeholder
                  </span>
                </div>
                <div className="text-ink font-typewriter text-sm space-y-4">
                  <h3 className="uppercase font-bold tracking-widest border-b border-gray-300 pb-2">
                    Project Notes
                  </h3>
                  <p className="leading-relaxed font-sans text-base">
                    A complex internal dashboard handling thousands of data
                    points rendering in real time. I optimized the component
                    lifecycle and switched to a canvas-based rendering approach
                    for the heavy metrics graphs.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
