import type { JourneyItem } from "../../types/journey";

export default function Diploma({ item }: { item: JourneyItem & { width: number; height: number } }) {
  return (
    <div
      className="bg-[#FFF8DC] border-4 border-[#D2B48C] shadow-md p-4 flex flex-col items-center justify-center font-typewriter relative"
      style={{ width: item.width, height: item.height }}
    >
      <div className="border-2 border-double border-[#D2B48C] w-full h-full flex flex-col items-center justify-center p-2 text-center bg-[#FDF5D3]">
        <h3 className="text-xl font-bold font-sans mb-2 uppercase text-[#5C4033]">
          {item.title}
        </h3>
        <p className="text-sm italic mb-1 text-[#8B4513] font-serif">
          {item.institution}
        </p>
        <p className="text-xs text-[#5C4033]">{item.year}</p>
        <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full border-2 border-yellow-700/60 opacity-60 flex items-center justify-center shadow-inner">
          <span className="text-[8px] font-stamp text-yellow-900 tracking-tighter">
            OFFICIAL
          </span>
        </div>
      </div>
    </div>
  );
}
