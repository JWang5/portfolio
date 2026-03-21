import { useEffect, useState } from "react";
import LoadingScene from "../components/LoadingScene";

interface DeskEntryLoaderProps {
  redirectTo?: string;
  loadingDurationMs?: number;
  revealDurationMs?: number;
}

export default function DeskEntryLoader({
  redirectTo = "/desk",
  loadingDurationMs = 1400,
  revealDurationMs = 700,
}: DeskEntryLoaderProps) {
  const [deskReady, setDeskReady] = useState(false);
  const [minimumDelayElapsed, setMinimumDelayElapsed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const isRevealing = deskReady && minimumDelayElapsed;

  useEffect(() => {
    const minDelayTimer = window.setTimeout(() => {
      setMinimumDelayElapsed(true);
    }, loadingDurationMs);

    return () => {
      window.clearTimeout(minDelayTimer);
    };
  }, [loadingDurationMs]);

  useEffect(() => {
    if (!isRevealing) {
      return;
    }

    const finishTimer = window.setTimeout(() => {
      window.history.replaceState({}, "", redirectTo);
      setIsComplete(true);
    }, revealDurationMs);

    return () => {
      window.clearTimeout(finishTimer);
    };
  }, [isRevealing, redirectTo, revealDurationMs]);

  return (
    <>
      <iframe
        title="Desk"
        src={redirectTo}
        loading="eager"
        aria-hidden={isComplete ? undefined : true}
        tabIndex={-1}
        onLoad={() => setDeskReady(true)}
        className="fixed inset-0 h-screen w-screen border-0 bg-canvas"
        style={{
          opacity: deskReady ? 1 : 0,
          pointerEvents: isComplete ? "auto" : "none",
        }}
      />

      {!isComplete && (
        <LoadingScene
          durationMs={loadingDurationMs}
          isRevealing={isRevealing}
        />
      )}
    </>
  );
}
