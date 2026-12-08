"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js stays out of the server bundle and the first paint.
const TurntableScene = dynamic(() => import("./TurntableScene"), { ssr: false });

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The interactive turntable in the hero. Mounts once the browser is idle so the
 * photo and headline (the LCP) are never held up. Without WebGL, or below
 * 1024px wide, it never appears and the photo carries the hero alone.
 */
export function HeroTurntable({ className = "" }: { className?: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches || !hasWebGL()) return;
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <div className={`animate-rise ${className}`}>
      <TurntableScene />
    </div>
  );
}
