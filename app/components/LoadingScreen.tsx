"use client"
import { useEffect, useState } from "react";

export function LoadingScreen({ duration = 2000 }: { duration?: number }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(id);
        setTimeout(() => setVisible(false), 300);
      }
    }, 30);
    return () => clearInterval(id);
  }, [duration]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white">
      <div className="flex w-[320px] flex-col items-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-orange-500">
          MEGA<span className="font-semibold">.news</span>
        </h1>
        <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-neutral-200">
          <div
            className="h-full rounded-full bg-orange-500 transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}