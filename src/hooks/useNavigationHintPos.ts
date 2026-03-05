import { useMemo } from "react";
import { CENTER_POSITION, JOURNEY_SHIFT_X } from "../data/constants";

export default function useNavigationHintPos() {
    // "my journey" hint arrow
    const journeyHint = useMemo(
        () => {
            const journeyToX = CENTER_POSITION + 430;
            const journeyToY = CENTER_POSITION + 230;
            return {
                startX: journeyToX,
                startY: journeyToY,
                endX: journeyToX + 170,
                endY: journeyToY + 30,
            };
        }, []
    );

    // "back" hint arrow
    const backHint = useMemo(
        () => {
            const journeyBackX = CENTER_POSITION + JOURNEY_SHIFT_X + 800;
            const journeyBackY = CENTER_POSITION + 300;
            return {
                startX: journeyBackX + 160,
                startY: journeyBackY - 60,
                endX: journeyBackX + 20,
                endY: journeyBackY - 20,
            };
        },
        [],
    );
    return {
        journeyHint,
        backHint,
    };
}
