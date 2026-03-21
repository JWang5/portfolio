import type { JourneyItem } from "../../types/journey";

export default function IdBadge({ item }: { item: JourneyItem & { width: number; height: number } }) {
  return (
    <div
      className="bg-white rounded-lg shadow-md border border-gray-200 flex flex-col items-center pt-8 pb-3 relative"
      style={{ width: item.width, height: item.height }}
    >
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-2 bg-canvas rounded-full shadow-inner border border-gray-100"></div>
      <div className="w-20 h-20 bg-gray-100 rounded-md mb-3 border-2 border-gray-200 overflow-hidden shrink-0">
        <img
          src={`https://api.dicebear.com/9.x/micah/svg?seed=${item.id}&mouth=smile&hair=pixie,full`}
          alt="avatar"
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-sm font-bold font-sans text-center px-1 leading-tight text-ink w-full">
        {item.title}
      </h3>
      <p className="text-[10px] text-blue-600 font-bold mt-1 uppercase tracking-wider">
        {item.organization}
      </p>
      <div className="mt-auto w-full bg-blue-600 text-white text-center py-[2px] text-[10px] font-typewriter tracking-widest uppercase">
        {item.year}
      </div>
    </div>
  );
}
