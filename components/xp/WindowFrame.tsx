"use client";

import { useEffect } from "react";
import { getWin, setWin, useWin } from "@/lib/shell";

/**
 * Client wrapper that hides a window while it is minimised or closed.
 * Navigating to a page always brings its window back (minimised → open);
 * only the welcome window remembers being closed for the session.
 */
export default function WindowFrame({
  winKey,
  className,
  children,
}: {
  winKey: string;
  className: string;
  children: React.ReactNode;
}) {
  const state = useWin(winKey);

  useEffect(() => {
    if (getWin(winKey) === "minimized") setWin(winKey, "open");
  }, [winKey]);

  return (
    <div className={className} data-win={winKey} hidden={state !== "open"}>
      {children}
    </div>
  );
}
