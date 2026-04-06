"use client";

export function useMobileDetect() {
  if (typeof window === "undefined") {
    return { isMobile: false, hasWebGL: true };
  }

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const hasWebGL = (() => {
    try {
      const canvas = document.createElement("canvas");
      return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  })();

  return { isMobile, hasWebGL };
}
