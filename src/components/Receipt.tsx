import React from "react";
import { motion } from "framer-motion";

interface ReceiptProps {
  initialX: number;
  initialY: number;
  rotation: number;
}

const Receipt: React.FC<ReceiptProps> = ({ initialX, initialY, rotation }) => {
  return (
    <motion.div
      drag
      dragMomentum={true}
      whileDrag={{ scale: 1.05, cursor: "grabbing", zIndex: 60, rotate: 0 }}
      whileHover={{ scale: 1.02 }}
      initial={{ x: initialX, y: initialY, rotate: rotation }}
      className={`absolute w-72 h-96 bg-gray-50 shadow-float p-6 flex flex-col cursor-grab border-l border-r border-t border-dashed border-gray-300 border-b-0`}
      style={{ zIndex: 15 }}
    >
      <div className="absolute top-2 w-full h-4 left-0 right-0 border-b border-dashed border-gray-300 opacity-50"></div>

      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-800 shadow-sm border border-slate-900 z-10" />

      <div className="text-center mb-6 mt-4">
        <h3 className="font-stamp text-xl tracking-widest uppercase">
          Alex Maker
        </h3>
        <p className="font-typewriter text-xs text-gray-500 mt-1">
          127.0.0.1 - LOCALHOST
        </p>
        <p className="font-typewriter text-xs text-gray-500">ORD #88219</p>
      </div>

      <div className="border-t border-b border-dashed border-gray-300 py-4 my-2 flex-grow space-y-2">
        <div className="flex justify-between font-typewriter text-sm">
          <span>React.js</span>
          <span>$12.00</span>
        </div>
        <div className="flex justify-between font-typewriter text-sm">
          <span>Node.js Env</span>
          <span>$8.00</span>
        </div>
        <div className="flex justify-between font-typewriter text-sm font-bold">
          <span>TypeScript</span>
          <span>$12.00</span>
        </div>
        <div className="flex justify-between font-typewriter text-sm">
          <span>Tailwind CSS</span>
          <span>$5.50</span>
        </div>
        <div className="flex justify-between font-typewriter text-sm">
          <span>Bugs (Fixed)</span>
          <span>-$2.00</span>
        </div>
      </div>

      <div className="flex justify-between items-center font-typewriter font-bold text-lg mt-2 relative">
        <span>TOTAL</span>
        <span>HIRED</span>

        <div className="absolute left-1/2 top-0 -translate-x-1/2 border-2 border-slate-400 text-slate-400 font-stamp p-1 transform rotate-12 opacity-80 text-sm">
          PAID
        </div>
      </div>

      <p className="font-typewriter text-[10px] text-center mt-6 text-gray-400 uppercase tracking-widest">
        Thank you for visiting!
      </p>
    </motion.div>
  );
};

export default Receipt;
