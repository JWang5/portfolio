import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";

interface BusinessCardModalProps {
  isOpen: boolean;
}

const EMAIL = "jiayiwng96@gmail.com";
const EMAIL_MAILTO = `mailto:${EMAIL}`;
const GITHUB_URL = "https://github.com/JWang5";
const LINKEDIN_URL = "https://www.linkedin.com/in/jiayi-wang-266201167";

export default function BusinessCardModal({ isOpen }: BusinessCardModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ scale: 0.7, y: -18, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.8, y: -12, opacity: 0 }}
          transition={{
            type: "spring",
            damping: 22,
            stiffness: 260,
            mass: 0.8,
          }}
          style={{ transformOrigin: "top right" }}
          className="absolute font-typewriter top-full right-0 mt-4 rounded-xl w-[360px] bg-card shadow-modal p-4 z-[100] cursor-default"
        >
          <div className="w-full h-full p-4 flex flex-col items-center justify-center gap-6">
            <div className="text-center w-full flex flex-col gap-1">
              <h2 className="text-2xl font-bold text-ink tracking-widest uppercase">
                Jiayi Wang
              </h2>
              <p className="text-xs text-muted uppercase tracking-[0.2em]">
                Frontend Developer
              </p>
            </div>
            <a
              href={EMAIL_MAILTO}
              className="flex items-center text-ink gap-4 cursor-pointer text-sm items-center justify-center"
            >
              <Mail size={16} />
              <span>{EMAIL}</span>
            </a>
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.open(GITHUB_URL, "_blank", "noopener")}
                className="inline-flex w-max text-sm items-center gap-3 rounded-full border border-ink px-6 py-2 text-ink transition-colors hover:bg-ink hover:text-card"
                type="button"
              >
                <IconBrandGithub size={16} className="text-current" />
                <span>GitHub</span>
              </button>

              <button
                onClick={() => window.open(LINKEDIN_URL, "_blank", "noopener")}
                className="inline-flex w-max text-sm items-center gap-3 rounded-full border border-ink px-6 py-2 text-ink transition-colors hover:bg-ink hover:text-card"
                type="button"
              >
                <IconBrandLinkedin size={16} className="text-current" />
                <span>Linkedin</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
