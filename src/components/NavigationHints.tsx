import React from "react";

interface NavigationHintsProps {
  centerPos: number;
}

const NavigationHints: React.FC<NavigationHintsProps> = ({ centerPos }) => {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply z-0">
      <svg className="absolute w-full h-full overflow-visible">
        {/* Style for the pencil drawing look */}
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
          {/* Arrow pointing East to Journey */}
          <path
            d={`M ${centerPos + 300} ${centerPos + 100} Q ${centerPos + 500} ${centerPos + 50} ${centerPos + 700} ${centerPos - 50}`}
          />
          <path
            d={`M ${centerPos + 670} ${centerPos - 20} L ${centerPos + 700} ${centerPos - 50} L ${centerPos + 675} ${centerPos - 65}`}
          />

          <text
            x={centerPos + 450}
            y={centerPos + 50}
            fill="currentColor"
            stroke="none"
            className="font-hand text-3xl rotate-[-15deg]"
          >
            Journey
          </text>
        </g>
      </svg>
    </div>
  );
};

export default NavigationHints;
