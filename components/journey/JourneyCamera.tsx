"use client";

import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useJourney } from "./JourneyContext";
import { getCameraFrameAtProgress } from "./cameraPaths";

export function JourneyCamera() {
  const { camera } = useThree();
  const { progress, sceneState } = useJourney();

  const currentPos = useRef(new THREE.Vector3(0, 0.4, 28));
  const currentLookAt = useRef(new THREE.Vector3(0, 3.2, 12));
  const currentUp = useRef(new THREE.Vector3(0, 1, 0));

  // Pointer parallax coordinates
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const parallaxMultiplier = useRef(1.0);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      prefersReducedMotion.current = mediaQuery.matches;
      const handler = (e: MediaQueryListEvent) => {
        prefersReducedMotion.current = e.matches;
      };
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((_, delta) => {
    const isReduced = prefersReducedMotion.current;

    // Smooth pointer lerp
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, 0.05);

    // Parallax suppression during READING mode or when reduced-motion is preferred
    const targetMultiplier = sceneState === "READING" || isReduced ? 0.0 : 1.0;
    parallaxMultiplier.current = THREE.MathUtils.lerp(
      parallaxMultiplier.current,
      targetMultiplier,
      0.08
    );

    // Retrieve spline coordinates for current normalized progress
    const { position, lookAt, bankingAngle, nearestAnchor } =
      getCameraFrameAtProgress(progress);

    // Dynamic target vectors with subtle parallax
    const targetPos = new THREE.Vector3().copy(position);
    targetPos.x += mouse.current.x * 0.28 * parallaxMultiplier.current;
    targetPos.y += -mouse.current.y * 0.18 * parallaxMultiplier.current;

    const targetLookAt = new THREE.Vector3().copy(lookAt);
    targetLookAt.x += mouse.current.x * 0.12 * parallaxMultiplier.current;

    // Banking Up Vector (zeroed if reduced-motion)
    const effectiveBanking = isReduced ? 0 : bankingAngle;
    const targetUp = new THREE.Vector3(
      Math.sin(effectiveBanking),
      Math.cos(effectiveBanking),
      0
    ).normalize();

    // Responsive damping (clamp delta to avoid tab-switch jumps)
    const safeDelta = Math.min(delta, 0.1);
    const lerpRate = THREE.MathUtils.clamp(safeDelta * 4.5, 0.01, 0.2);

    currentPos.current.lerp(targetPos, lerpRate);
    currentLookAt.current.lerp(targetLookAt, lerpRate);
    currentUp.current.lerp(targetUp, lerpRate);

    // Apply to Three.js camera
    camera.position.copy(currentPos.current);
    camera.up.copy(currentUp.current);
    camera.lookAt(currentLookAt.current);

    // Smooth FOV interpolation based on nearest anchor
    if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
      const pCam = camera as THREE.PerspectiveCamera;
      pCam.fov = THREE.MathUtils.lerp(pCam.fov, nearestAnchor.fov, 0.04);
      pCam.updateProjectionMatrix();
    }
  });

  return null;
}
