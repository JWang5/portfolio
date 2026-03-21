import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export interface CanvasPoint {
  x: number;
  y: number;
}

export interface PencilDrawingLayerHandle {
  beginStroke: (point: CanvasPoint) => void;
  extendStroke: (point: CanvasPoint) => void;
  endStroke: () => void;
  reset: () => void;
}

interface PencilDrawingLayerProps {
  onHasStrokesChange?: (hasStrokes: boolean) => void;
}

interface Stroke {
  id: number;
  points: CanvasPoint[];
}

const MIN_POINT_DISTANCE = 2;
const PENCIL_FILTER_ID = "pencil-drawing";

function appendPoint(stroke: Stroke, point: CanvasPoint): Stroke {
  const lastPoint = stroke.points[stroke.points.length - 1];

  if (!lastPoint) {
    return { ...stroke, points: [point] };
  }

  const distance = Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y);
  if (distance < MIN_POINT_DISTANCE) {
    return stroke;
  }

  return {
    ...stroke,
    points: [...stroke.points, point],
  };
}

function buildStrokePath(points: CanvasPoint[]) {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const point = points[0];
    return `M ${point.x} ${point.y}`;
  }

  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length - 1; index += 1) {
    const currentPoint = points[index];
    const nextPoint = points[index + 1];
    const midpointX = (currentPoint.x + nextPoint.x) / 2;
    const midpointY = (currentPoint.y + nextPoint.y) / 2;
    path += ` Q ${currentPoint.x} ${currentPoint.y} ${midpointX} ${midpointY}`;
  }

  const penultimatePoint = points[points.length - 2];
  const lastPoint = points[points.length - 1];
  return `${path} Q ${penultimatePoint.x} ${penultimatePoint.y} ${lastPoint.x} ${lastPoint.y}`;
}

const PencilDrawingLayer = forwardRef<
  PencilDrawingLayerHandle,
  PencilDrawingLayerProps
>(function PencilDrawingLayer({ onHasStrokesChange }, ref) {
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [activeStroke, setActiveStroke] = useState<Stroke | null>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const strokeIdRef = useRef(1);

  const syncActiveStroke = useCallback((stroke: Stroke | null) => {
    activeStrokeRef.current = stroke;
    setActiveStroke(stroke);
    onHasStrokesChange?.(strokesRef.current.length > 0 || stroke !== null);
  }, [onHasStrokesChange]);

  useImperativeHandle(ref, () => ({
    beginStroke(point) {
      const nextStroke = {
        id: strokeIdRef.current++,
        points: [point],
      };

      syncActiveStroke(nextStroke);
    },
    extendStroke(point) {
      const currentStroke = activeStrokeRef.current;

      if (!currentStroke) {
        const nextStroke = {
          id: strokeIdRef.current++,
          points: [point],
        };

        syncActiveStroke(nextStroke);
        return;
      }

      const nextStroke = appendPoint(currentStroke, point);
      if (nextStroke !== currentStroke) {
        syncActiveStroke(nextStroke);
      }
    },
    endStroke() {
      const currentStroke = activeStrokeRef.current;
      if (!currentStroke) return;

      setStrokes((previous) => {
        const nextStrokes = [...previous, currentStroke];
        strokesRef.current = nextStrokes;
        onHasStrokesChange?.(nextStrokes.length > 0);
        return nextStrokes;
      });
      syncActiveStroke(null);
    },
    reset() {
      setStrokes([]);
      strokesRef.current = [];
      onHasStrokesChange?.(false);
      syncActiveStroke(null);
    },
  }), [onHasStrokesChange, syncActiveStroke]);

  const visibleStrokes = activeStroke ? [...strokes, activeStroke] : strokes;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] opacity-40 mix-blend-multiply">
      <svg className="h-full w-full overflow-visible">
        <defs>
          <filter
            id={PENCIL_FILTER_ID}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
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
        {visibleStrokes.map((stroke) => {
          const path = buildStrokePath(stroke.points);
          const firstPoint = stroke.points[0];

          return (
            <g
              key={stroke.id}
              fill="none"
              filter={`url(#${PENCIL_FILTER_ID})`}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.6"
              className="text-ink"
            >
              {stroke.points.length === 1 && firstPoint ? (
                <circle
                  cx={firstPoint.x}
                  cy={firstPoint.y}
                  r="1.8"
                  fill="currentColor"
                  stroke="none"
                />
              ) : (
                <path d={path} />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
});

export default PencilDrawingLayer;
