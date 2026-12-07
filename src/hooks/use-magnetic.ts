"use client";

import { useCallback, useEffect, useState } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { magnetic } from "@/animations/presets";

/**
 * Magnetic pull toward the pointer. Disabled for touch/coarse pointers and
 * reduced motion. Returns spring values for `style={{ x, y }}` and handlers.
 */
export function useMagnetic(strength: number = magnetic.strength) {
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const x = useSpring(useMotionValue(0), magnetic.spring);
  const y = useSpring(useMotionValue(0), magnetic.spring);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !reduced;

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-magnetic.maxOffset, Math.min(magnetic.maxOffset, v));
      x.set(clamp((e.clientX - (rect.left + rect.width / 2)) * strength));
      y.set(clamp((e.clientY - (rect.top + rect.height / 2)) * strength));
    },
    [enabled, strength, x, y],
  );

  const onPointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { x, y, onPointerMove, onPointerLeave, enabled };
}
