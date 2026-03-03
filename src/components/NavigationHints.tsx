import React from "react";

interface NavigationHintsProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  label: string;
  bend?: number;
  onJourneyClick: () => void;
}

const NavigationHints: React.FC<NavigationHintsProps> = ({
  startX,
  startY,
  endX,
  endY,
  label,
  bend = 80,
  onJourneyClick,
}) => {
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2 + bend;
  const dx = endX - midX;
  const dy = endY - midY;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const arrowLength = 16;
  const arrowWidth = 8;
  const leftX = endX - ux * arrowLength - uy * arrowWidth;
  const leftY = endY - uy * arrowLength + ux * arrowWidth;
  const rightX = endX - ux * arrowLength + uy * arrowWidth;
  const rightY = endY - uy * arrowLength - ux * arrowWidth;

  return (
    <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply z-0">
      <svg className="absolute w-full h-full overflow-visible">
        <defs>
          <filter id="pencil" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <g
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          filter="url(#pencil)"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
          className="text-ink"
        >
          <path
            d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
          />
          <path
            d={`M ${leftX} ${leftY} L ${endX} ${endY} L ${rightX} ${rightY}`}
          />
        </g>
      </svg>

      <div
        className="absolute no-pan pointer-events-auto font-hand text-3xl text-ink/70 hover:text-ink cursor-pointer select-none"
        style={{
          left: endX,
          top: endY + 24,
          transform: "translateX(-50%)",
        }}
        onClick={onJourneyClick}
        onPointerDown={(event) => event.stopPropagation()}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onJourneyClick();
          }
        }}
      >
        {label}
      </div>
    </div>
  );
};

export default NavigationHints;
