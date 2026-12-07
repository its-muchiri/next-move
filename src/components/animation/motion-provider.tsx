"use client";

import { MotionConfig } from "motion/react";
import { motionConfig } from "@/animations/motion-config";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig {...motionConfig}>{children}</MotionConfig>;
}
