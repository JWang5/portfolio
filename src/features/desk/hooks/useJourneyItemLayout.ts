import { useCallback } from "react";
import { ITEM_SIZES } from "../constants";

export default function useJourneyItemLayout() {
  const getJourneyItemSize = useCallback((type: string) => {
    return ITEM_SIZES[type as keyof typeof ITEM_SIZES] ?? {
      width: 0,
      height: 0,
    };
  }, []);

  return {
    getJourneyItemSize,
  };
}
