import { useMemo } from "react";

// Cheap heuristic: low core count or small viewport => fewer particles / simpler scene.
export function useDevicePerf() {
  return useMemo(() => {
    const cores = navigator.hardwareConcurrency || 4;
    const isSmallScreen = window.innerWidth < 768;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let tier = "high";
    if (cores <= 4 || (isSmallScreen && isCoarsePointer)) tier = "low";
    else if (cores <= 6) tier = "mid";

    return {
      tier,
      particleCount: tier === "high" ? 2200 : tier === "mid" ? 1100 : 500,
      dpr: tier === "high" ? [1, 2] : [1, 1.25],
    };
  }, []);
}

export function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}