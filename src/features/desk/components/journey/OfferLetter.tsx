import type { JourneyItem } from "../../types/journey";

export default function OfferLetter({ item }: { item: JourneyItem & { width: number; height: number } }) {
  return (
    <div
      className="bg-paper shadow-md p-6 font-typewriter text-xs text-gray-800 flex flex-col paper-noisy relative overflow-hidden"
      style={{ width: item.width, height: item.height }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/5 to-transparent pointer-events-none mix-blend-multiply opacity-50"></div>
      <div className="border-b border-gray-300 pb-2 mb-4 relative z-10">
        <h3 className="text-lg font-bold uppercase tracking-wider">
          {item.organization}
        </h3>
        <p className="text-muted mt-1">{item.year}</p>
      </div>
      <p className="mb-4 relative z-10 text-ink">Dear Jiayi,</p>
      <p className="mb-2 leading-relaxed relative z-10 text-ink">
        We are thrilled to offer you the position of{" "}
        <strong className="bg-yellow-200 text-lg px-1 text-ink">
          {item.title}
        </strong>
        .
      </p>
      <p className="mb-4 leading-relaxed line-clamp-4 relative z-10 text-ink/80">
        Your skills align perfectly with our mission. We are excited for you to
        join our team and contribute to our fast-paced environment.
      </p>
      <div className="mt-auto relative z-10">
        <p className="text-ink">Sincerely,</p>
        <div className="font-hand text-2xl text-blue-800 mt-1 rotate-[-2deg] opacity-90">
          Recruitment Team
        </div>
      </div>
    </div>
  );
}
