"use client";

import dynamic from "next/dynamic";
import { useCanRunHeroCanvas } from "@/lib/motion-preferences";

const HeroParticleGrid = dynamic(
  () => import("@/components/hero-particle-grid").then((mod) => mod.HeroParticleGrid),
  { ssr: false }
);

export function HeroParticleGridMount() {
  const canRun = useCanRunHeroCanvas();

  if (!canRun) {
    return null;
  }

  return <HeroParticleGrid />;
}
