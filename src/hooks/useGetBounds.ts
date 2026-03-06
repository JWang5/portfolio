import type { Bounds, Target } from "../types/layout";

export function getBounds(targets: Target[]): Bounds {
    const minX = Math.min(...targets.map((item) => item.x));
    const minY = Math.min(...targets.map((item) => item.y));
    const maxX = Math.max(...targets.map((item) => item.x + item.width));
    const maxY = Math.max(...targets.map((item) => item.y + item.height));

    return {
        minX,
        minY,
        maxX,
        maxY,
        centerX: (minX + maxX) / 2,
        centerY: (minY + maxY) / 2,
    };
}