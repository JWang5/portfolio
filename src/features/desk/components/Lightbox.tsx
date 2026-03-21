import { motion } from "framer-motion";
import type { ActiveItem } from "../types/portfolio";

interface LightboxProps {
  item: ActiveItem;
  onClose: () => void;
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  const { project } = item;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ rotateX: -90, opacity: 0, originX: 0.5, originY: 0.5 }}
        animate={{ rotateX: 0, opacity: 1 }}
        exit={{ rotateX: 90, opacity: 0, transition: { duration: 0.3 } }}
        transition={{ type: "spring", damping: 20, stiffness: 150 }}
        className="relative w-full max-w-5xl h-[85vh] mt-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-10 left-12 w-48 h-12 bg-folder rounded-t-xl flex items-center justify-center shadow-inner paper-noisy">
          <span className="font-stamp text-ink text-lg uppercase tracking-widest rotate-[-2deg]">
            Past Work
          </span>
        </div>

        <div className="w-full h-full bg-folder rounded-lg shadow-2xl p-2 paper-noisy flex flex-col relative">
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 flex items-center justify-center tape-strip hover:bg-tape/80 hover:scale-105 transition-transform z-50 cursor-pointer shadow-sm px-6 py-1"
            aria-label="Close"
            type="button"
          >
            <span className="font-hand text-ink text-xl font-bold select-none">
              Close
            </span>
          </button>

          <div className="flex-1 w-full bg-paper shadow-inner rounded p-8 flex flex-col md:flex-row gap-8 overflow-y-auto mix-blend-multiply border border-black/5">
            <div className="w-full md:w-1/2 flex flex-col pt-4">
              <div className="relative w-full aspect-square shadow-md border-[6px] border-white overflow-hidden group" style={{ backgroundColor: project.backgroundColor ?? 'transparent' }}>
                {project.videoUrl ? (
                  <video
                    className="w-full h-full object-contain"
                    controls
                    playsInline
                    poster={project.image}
                  >
                    <source src={project.videoUrl} type="video/mp4" />
                    <p>Your browser does not support the video tag.</p>
                  </video>
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain duration-500"
                  />
                )}
              </div>

              <div className="flex gap-6 mt-8 justify-center">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-stamp text-blueInk text-lg uppercase border-4 border-blueInk px-6 py-2 rotate-[-3deg] hover:bg-blueInk hover:text-white transition-colors"
                  >
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-stamp text-ink/80 text-lg uppercase border-4 border-ink/80 px-6 py-2 rotate-[2deg] hover:bg-ink hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="font-typewriter w-full md:w-1/2 flex flex-col">
              <div className="border-b-2 border-border pb-6 mb-6 relative">
                <p className=" text-xs text-muted uppercase tracking-widest mb-2">
                  Project Report No. {item.id}
                </p>
                <h2 className="text-4xl mb-2 font-bold uppercase underline underline-offset-4 decoration-2">
                  {project.title}
                </h2>
                <p className="text-sm font-bold">Date: {project.date}</p>
              </div>

              <div className="text-ink text-sm md:text-base leading-relaxed space-y-6">
                <div>
                  <h3 className="uppercase font-bold border-b border-black/10 px-2 inline-block mb-2 text-ink bg-sticky/50">
                    1. Problem
                  </h3>
                  <p className="pl-2 border-l-2 border-alert/50">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h3 className="uppercase font-bold border-b border-black/10 px-2 inline-block mb-2 text-ink bg-sticky/50">
                    2. Solution
                  </h3>
                  <p className="pl-2 border-l-2 border-blueInk/50">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <h3 className="uppercase font-bold border-b border-black/10 px-2 inline-block mb-2 text-ink bg-sticky/50">
                    3. Stack
                  </h3>
                  <ul className="pl-2 space-y-1">
                    {project.stack.map((tech, i) => (
                      <li key={i} className="flex gap-2 items-center">
                        <span className="text-alert font-bold">*</span> {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
