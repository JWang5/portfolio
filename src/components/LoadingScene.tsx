import { useEffect, useState } from "react";

interface LoadingSceneProps {
  durationMs: number;
  isRevealing: boolean;
  onPointerDown?: () => void;
}

export default function LoadingScene({
  durationMs,
  isRevealing,
  onPointerDown,
}: LoadingSceneProps) {
  const [loadingValue, setLoadingValue] = useState(0);

  useEffect(() => {
    const stepMs = 40;
    const increment = 100 / (durationMs / stepMs);
    const resetTimer = window.setTimeout(() => setLoadingValue(0), 0);

    const interval = window.setInterval(() => {
      setLoadingValue((value) => Math.min(100, value + increment));
    }, stepMs);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(interval);
    };
  }, [durationMs]);

  return (
    <div
      className={`loading-overlay ${isRevealing ? "loading-out" : ""}`}
      onPointerDown={onPointerDown}
    >
      <div className="loading-spotlight">
        <div className="loading-wood" />

        <div className="prop prop-cup" aria-hidden="true">
          ☕
        </div>

        <div className="prop prop-paper" />

        <div className="prop prop-pen">
          <span className="pen-cap" />
          <span className="pen-tip" />
        </div>

        <div className="loading-label font-typewriter">
          Organizing the Chaos...
        </div>

        <div className="loading-progress">
          <div className="loading-progressbar" aria-hidden="true">
            <div
              className="loading-progressbar-indicator"
              style={{ transform: `translateX(-${100 - loadingValue}%)` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
