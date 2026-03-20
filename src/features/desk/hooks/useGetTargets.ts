import { useMemo } from "react";
import portfolioData from "@/data/portfolio";
import { CENTER_POSITION, ITEM_SIZES } from "../constants";
import type { Target, TargetType } from "../types/layout";

export default function useGetTargets(type: TargetType, shiftX = 0): Target[] {
  return useMemo(() => {
    // flatten data
    const { journey, ...mainData } = portfolioData;
    const flatJourney = journey.flat(1);
    const flatMain = Object.values(mainData).flat(1);
    const items = type === "journey" ? flatJourney : flatMain;

    return items.map((item: {
      offsetX: number;
      offsetY: number;
      type?: string;
    }) => {
      const size = ITEM_SIZES[item.type as keyof typeof ITEM_SIZES] ||
        { width: 0, height: 0 };
      return {
        x: CENTER_POSITION + item.offsetX + shiftX,
        y: CENTER_POSITION + item.offsetY,
        width: size.width,
        height: size.height,
      };
    });
  }, [shiftX, type]);
}
