import { useMemo } from "react";
import portfolioData from "../data/data.json";
import type { Target } from "./model/types";
import { CENTER_POSITION, ITEM_SIZES } from "../data/constants";

type TargetType = "main" | "journey";

export default function useGetTargets(type: TargetType, journeyShiftX = 0): Target[] {
  return useMemo(() => {
    // flatten data
    const data = JSON.parse(JSON.stringify(portfolioData));
    const { journey, ...mainData } = data;
    const flatJourney = journey.flat(1);
    const flatMain = Object.values(mainData).flat(1);
    const items = type === "journey" ? flatJourney : flatMain;

    return items.map((item: {
      offsetX: number;
      offsetY: number;
      type: string;
    }) => {
      const size = ITEM_SIZES[item.type as keyof typeof ITEM_SIZES] ||
        { width: 0, height: 0 };
      return {
        x: CENTER_POSITION + item.offsetX + journeyShiftX,
        y: CENTER_POSITION + item.offsetY,
        width: size.width,
        height: size.height,
      };
    });
  }, [journeyShiftX, type]);
}