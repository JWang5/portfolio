import { AnimatePresence, motion } from "framer-motion";
import { Copy, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface BusinessCardModalProps {
  isOpen: boolean;
}

const EMAIL = "jiayiwng96@gmail.com";
const GITHUB_URL = "https://github.com/JWang5";
const LINKEDIN_URL = "https://linkedin.com";
const COPY_TOAST_MS = 2000;

export default function BusinessCardModal({ isOpen }: BusinessCardModalProps) {
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen && toastTimeoutRef.current !== null) {
      window.clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current !== null) {
        window.clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = EMAIL;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setShowToast(true);

      if (toastTimeoutRef.current !== null) {
        window.clearTimeout(toastTimeoutRef.current);
      }

      toastTimeoutRef.current = window.setTimeout(() => {
        setShowToast(false);
      }, COPY_TOAST_MS);
    } catch {
      setShowToast(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ scale: 0.8, rotateY: 90, opacity: 0 }}
          animate={{ scale: 1, rotateY: 0, opacity: 1 }}
          exit={{ scale: 0.8, rotateY: -90, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="absolute top-full right-0 mt-4 w-[360px] h-[300px] bg-card shadow-modal p-4 z-[100] paper-noisy cursor-default"
          style={{
            perspective: "1000px",
          }}
        >
          <div className="w-full h-full border-2 border-cardBorder p-6 flex flex-col items-center justify-center relative bg-card/80">
            <div className="text-center w-full">
              <h2 className="text-2xl font-typewriter font-bold text-ink tracking-widest mt-2 uppercase">
                Jiayi Wang
              </h2>
              <p className="font-typewriter text-xs text-gray-500 mt-4 uppercase tracking-[0.2em]">
                Frontend Developer
              </p>
            </div>

            <div className="w-16 h-[2px] bg-divider my-6"></div>

            <div className="flex flex-col gap-5 font-typewriter text-sm text-gray-700 w-full px-4 mb-2">
              <button
                onClick={copyEmail}
                className="flex items-center gap-4 hover:text-ink transition-colors group text-left cursor-pointer"
                type="button"
              >
                <div className="w-5 flex justify-center">
                  <Copy
                    size={18}
                    className="text-gray-600 group-hover:text-ink"
                  />
                </div>
                <span>{EMAIL}</span>
              </button>

              <a
                href={GITHUB_URL}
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
                href={LINKEDIN_URL}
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
                <span>linkedin.com</span>
              </a>
            </div>
          </div>

          <AnimatePresence>
            {showToast && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-ink text-canvas font-sans text-xs px-4 py-2 rounded-full shadow-lg border border-gray-700"
                role="status"
                aria-live="polite"
              >
                Copied!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
