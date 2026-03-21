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
  const [deskReady, setDeskReady] = useState(() => {
    if (typeof document === "undefined") {
      return false;
    }
    return document.documentElement.dataset.deskReady === "true";
  });
  const [minimumDelayElapsed, setMinimumDelayElapsed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const isRevealing = deskReady && minimumDelayElapsed;

  useEffect(() => {
    if (deskReady) {
      return;
    }

    const handleDeskReady = () => {
      setDeskReady(true);
    };

    window.addEventListener("desk:ready", handleDeskReady);

    return () => {
      window.removeEventListener("desk:ready", handleDeskReady);
    };
  }, [deskReady]);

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
      if (window.location.pathname !== redirectTo) {
        window.history.replaceState(window.history.state, "", redirectTo);
      }
      setIsComplete(true);
    }, revealDurationMs);

    return () => {
      window.clearTimeout(finishTimer);
    };
  }, [isRevealing, redirectTo, revealDurationMs]);

  return (
    !isComplete ? (
      <LoadingScene
        durationMs={loadingDurationMs}
        isRevealing={isRevealing}
      />
    ) : null
  );
}
