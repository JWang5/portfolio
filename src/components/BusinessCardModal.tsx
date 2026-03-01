import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Linkedin, Github } from "lucide-react";

interface BusinessCardModalProps {
  isOpen: boolean;
}

const BusinessCardModal: React.FC<BusinessCardModalProps> = ({ isOpen }) => {
  const [showToast, setShowToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("hello@developer.com");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ scale: 0.8, rotateY: 90, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          exit={{ scale: 0.8, rotateY: -90, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="absolute top-full right-0 mt-4 w-[360px] h-[300px] bg-[#F4F2EC] shadow-2xl p-4 z-[100] paper-noisy cursor-default"
          style={{
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.05)",
            perspective: "1000px",
          }}
        >
          <div className="w-full h-full border-2 border-[#E5E0D8] p-6 flex flex-col items-center justify-center relative bg-[#F4F2EC]/80">
            {/* Top section: Name & Role */}
            <div className="text-center w-full">
              <h2 className="text-2xl font-typewriter font-bold text-ink tracking-widest mt-2 uppercase">
                Jiayi Wang
              </h2>
              <p className="font-typewriter text-xs text-gray-500 mt-4 uppercase tracking-[0.2em]">
                Frontend Developer
              </p>
            </div>

            {/* Divider */}
            <div className="w-16 h-[2px] bg-[#D4D0C5] my-6"></div>

            {/* Bottom section: Handles & Contact */}
            <div className="flex flex-col gap-5 font-typewriter text-sm text-gray-700 w-full px-4 mb-2">
              <button
                onClick={copyEmail}
                className="flex items-center gap-4 hover:text-ink transition-colors group text-left cursor-pointer"
              >
                <div className="w-5 flex justify-center">
                  <Copy
                    size={18}
                    className="text-gray-600 group-hover:text-ink"
                  />
                </div>
                <span>jiayiwng96@gmail.com</span>
              </button>

              <a
                href="https://github.com/JWang5"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 hover:text-ink transition-colors group w-max"
              >
                <div className="w-5 flex justify-center">
                  <Github
                    size={18}
                    className="text-gray-600 group-hover:text-ink"
                  />
                </div>
                <span>github.com/JWang5</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 hover:text-ink transition-colors group w-max"
              >
                <div className="w-5 flex justify-center">
                  <Linkedin
                    size={18}
                    className="text-gray-600 group-hover:text-ink"
                  />
                </div>
                <span>linkedin.com/in/alexmaker</span>
              </a>
            </div>
          </div>

          {/* Custom Toast Notification */}
          <AnimatePresence>
            {showToast && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-ink text-canvas font-sans text-xs px-4 py-2 rounded-full shadow-lg border border-gray-700"
              >
                Copied!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BusinessCardModal;
