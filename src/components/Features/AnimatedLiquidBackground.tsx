"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import WAVES from "vanta/dist/vanta.waves.min";

const AnimatedLiquidBackground = () => {
  const ref = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    if (!vantaEffect.current && ref.current) {
      vantaEffect.current = WAVES({
        el: ref.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x2e2e2e, // base wave color
        shininess: 50,
        waveHeight: 20,
        waveSpeed: 1.2,
        zoom: 0.9,
      });
    }

    // Cleanup on unmount
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  // Must have a visible container with height!
  return (
    <div
      ref={ref}
      className="absolute inset-0 z-0 w-full h-full"
      style={{ position: "absolute", top: 0, left: 0 }}
    />
  );
};

export default AnimatedLiquidBackground;
