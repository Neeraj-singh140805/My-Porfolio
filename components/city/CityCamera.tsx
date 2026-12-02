"use client";

import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useCity, DISTRICTS } from "@/lib/cityContext";

export function CityCamera() {
  const { camera } = useThree();
  const { targetDistrict, prefersReducedMotion } = useCity();

  const currentLookAt = useRef(new THREE.Vector3(0, 2, 2));
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouse.current.targetY = (e.clientY / window.innerHeight - 0.5) * 1.0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouse.current.targetX = (touch.clientX / window.innerWidth - 0.5) * 1.5;
        mouse.current.targetY = (touch.clientY / window.innerHeight - 0.5) * 1.0;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useFrame((_, delta) => {
    if (typeof document !== "undefined" && document.hidden) return;

    const district = DISTRICTS[targetDistrict] || DISTRICTS.overview;
    const [targetX, targetY, targetZ] = district.cameraPos;
    const [lookX, lookY, lookZ] = district.cameraTarget;

    // Subtle mouse/touch tilt
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, 0.05);

    const parallaxX = prefersReducedMotion ? 0 : mouse.current.x * 1.2;
    const parallaxY = prefersReducedMotion ? 0 : -mouse.current.y * 0.8;

    // Smooth camera position interpolation
    const lerpSpeed = prefersReducedMotion ? 0.15 : 0.04;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX + parallaxX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY + parallaxY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, lerpSpeed);

    // Smooth camera lookAt interpolation
    currentLookAt.current.x = THREE.MathUtils.lerp(currentLookAt.current.x, lookX + parallaxX * 0.4, lerpSpeed);
    currentLookAt.current.y = THREE.MathUtils.lerp(currentLookAt.current.y, lookY, lerpSpeed);
    currentLookAt.current.z = THREE.MathUtils.lerp(currentLookAt.current.z, lookZ, lerpSpeed);

    camera.lookAt(currentLookAt.current);
  });

  return null;
}
