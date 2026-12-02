import * as THREE from "three";
import { SceneAnchor, SceneId } from "./types";

export interface PrimaryNavItem {
  id: string;
  label: string;
  targetSceneId: SceneId;
  matchingSceneIds: SceneId[];
  cinematicSubtitle: string;
}

export const PRIMARY_NAV_ITEMS: PrimaryNavItem[] = [
  { id: "home", label: "HOME / ABOUT", targetSceneId: 1, matchingSceneIds: [1, 2], cinematicSubtitle: "Introduction, Bio & Vision" },
  { id: "journey", label: "MY JOURNEY", targetSceneId: 3, matchingSceneIds: [3], cinematicSubtitle: "The Origin // Academic & Milestones" },
  { id: "projects", label: "PROJECTS", targetSceneId: 4, matchingSceneIds: [4], cinematicSubtitle: "The Creations // 4 Software Systems" },
  { id: "skills", label: "SKILLS", targetSceneId: 5, matchingSceneIds: [5], cinematicSubtitle: "The Intelligence // Technical Arsenal" },
  { id: "engineering", label: "ENGINEERING", targetSceneId: 6, matchingSceneIds: [6], cinematicSubtitle: "The Engineering // Systems Architecture" },
  { id: "achievements", label: "ACHIEVEMENTS", targetSceneId: 7, matchingSceneIds: [7], cinematicSubtitle: "The Gallery // Certificates & Awards" },
  { id: "contact", label: "CONTACT", targetSceneId: 8, matchingSceneIds: [8], cinematicSubtitle: "The Secret Core // Direct Channels" },
];

/**
 * 8 SCENE ANCHORS ALONG THE CONTINUOUS JOURNEY
 * Each anchor maps to a normalized progress value (0.0 to 1.0)
 * and defines the ideal cinematic camera framing for that environment.
 */
export const SCENE_ANCHORS: SceneAnchor[] = [
  {
    id: 1,
    name: "01 // THE INVITATION",
    shortName: "01 INVITATION",
    navLabel: "HOME / ABOUT",
    tagline: "Step Into My World",
    narrative: "THE PERSON BEHIND THE CODE. SOFTWARE DEVELOPER & AI ENGINEER.",
    progress: 0.0,
    cameraPos: [0, 0.4, 28],
    lookAt: [0, 3.2, 12],
    bankingAngle: 0.0,
    fov: 46,
  },
  {
    id: 2,
    name: "02 // THE PASSAGE",
    shortName: "02 PASSAGE",
    navLabel: "HOME / ABOUT",
    tagline: "A Journey Begins",
    narrative: "EVERY SYSTEM HAS AN ORIGIN. FOLLOWING THE ENERGY SIGNAL.",
    progress: 0.14,
    cameraPos: [0.2, 0.0, 4],
    lookAt: [0, 0.4, -18],
    bankingAngle: 0.02,
    fov: 48,
  },
  {
    id: 3,
    name: "03 // THE ORIGIN",
    shortName: "03 ORIGIN",
    navLabel: "MY JOURNEY",
    tagline: "Where It All Started",
    narrative: "FROM LEARNING HOW SYSTEMS WORK TO BUILDING SYSTEMS THAT SOLVE REAL PROBLEMS.",
    progress: 0.28,
    cameraPos: [-1.8, 2.2, -32],
    lookAt: [0.2, 4.2, -36],
    bankingAngle: -0.05,
    fov: 50,
  },
  {
    id: 4,
    name: "04 // THE CREATIONS",
    shortName: "04 CREATIONS",
    navLabel: "PROJECTS",
    tagline: "Ideas in Motion",
    narrative: "FOUR BESPOKE WORLDS REPRESENTING FOUR COMPLETE SOFTWARE SYSTEMS.",
    progress: 0.42,
    cameraPos: [0, 1.4, -70],
    lookAt: [0, 0.2, -76],
    bankingAngle: 0.0,
    fov: 48,
  },
  {
    id: 5,
    name: "05 // THE INTELLIGENCE",
    shortName: "05 INTELLIGENCE",
    navLabel: "SKILLS",
    tagline: "Thinking Beyond",
    narrative: "WHERE TECHNOLOGY BREATHES WITH LIFE. ACTIVE SYNAPTIC ARCHITECTURE.",
    progress: 0.56,
    cameraPos: [0, 0.3, -110],
    lookAt: [0, 0.8, -116],
    bankingAngle: 0.03,
    fov: 48,
  },
  {
    id: 6,
    name: "06 // THE ENGINEERING",
    shortName: "06 ENGINEERING",
    navLabel: "ENGINEERING",
    tagline: "Building the Impossible",
    narrative: "FROM INTELLIGENT IDEAS TO ENGINEERED SYSTEMS. THE EXPLODED MACHINE.",
    progress: 0.70,
    cameraPos: [2.5, 1.8, -150],
    lookAt: [0, 0.2, -155],
    bankingAngle: 0.06,
    fov: 48,
  },
  {
    id: 7,
    name: "07 // THE GALLERY",
    shortName: "07 ACHIEVEMENTS",
    navLabel: "ACHIEVEMENTS",
    tagline: "Proof of Work",
    narrative: "A MONUMENTAL EXHIBITION OF ACCREDITED CREDENTIALS, HACKATHON HONORS & CODE.",
    progress: 0.85,
    cameraPos: [0, 1.5, -184],
    lookAt: [0, 0.6, -192],
    bankingAngle: 0.0,
    fov: 48,
  },
  {
    id: 8,
    name: "08 // THE SECRET CORE",
    shortName: "08 SECRET CORE",
    navLabel: "CONTACT",
    tagline: "The Ultimate Truth",
    narrative: "THE MACHINE WAS NEVER THE SECRET. THE ENGINEER WAS.",
    progress: 1.0,
    cameraPos: [0, 0.2, -224],
    lookAt: [0, 0.5, -230],
    bankingAngle: 0.0,
    fov: 46,
  },
];

/**
 * 3D CATMULL-ROM SPLINE CAMERA PATH
 * True 3D spatial trajectory through all 8 environments
 */
export const cameraSplinePath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.4, 28), // 01. The Invitation: Low dais eye-level
  new THREE.Vector3(0.2, 0.2, 16), // Approaching monolithic portal slit
  new THREE.Vector3(0, 0.1, 10), // Passing through the portal gateway
  new THREE.Vector3(0.2, 0.0, 4), // 02. The Passage: Central runway glide
  new THREE.Vector3(-0.8, 0.6, -14), // Banking out of the passage
  new THREE.Vector3(-1.8, 2.2, -32), // 03. The Origin: Elevated spiral viewing vantage
  new THREE.Vector3(-0.4, 1.8, -48), // Gliding past the learning spire
  new THREE.Vector3(0, 1.4, -70), // 04. The Creations: Panoramic vantage of rotunda
  new THREE.Vector3(0.4, 0.8, -90), // Transitioning from project rotunda
  new THREE.Vector3(0, 0.3, -110), // 05. The Intelligence: Eye-level facing neural brain
  new THREE.Vector3(1.2, 1.0, -132), // Sweeping up into engineering conduit
  new THREE.Vector3(2.5, 1.8, -150), // 06. The Engineering: Elevated 3/4 isometric perspective
  new THREE.Vector3(1.2, 1.4, -168), // Transitioning out of exploded chassis into Gallery portal
  new THREE.Vector3(0, 1.5, -184), // 07. The Gallery: Grand entrance to the Achievement Exhibition
  new THREE.Vector3(-0.2, 0.7, -206), // Passing final containment gate into Secret Core
  new THREE.Vector3(0, 0.2, -224), // 08. The Secret Core: Centered facing crystalline hypercube
]);

/**
 * 3D LOOK-AT TARGET SPLINE
 * Coordinates the camera's gaze toward meaningful architectural centerpieces
 */
export const lookAtSplinePath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 3.2, 12), // Looking up at towering monolithic portal slit
  new THREE.Vector3(0, 1.5, 6), // Looking forward into portal opening
  new THREE.Vector3(0, 0.4, -18), // Looking down the grand passage tunnel
  new THREE.Vector3(0.2, 4.2, -36), // Looking up at the ascending helical learning tower
  new THREE.Vector3(0, 0.2, -76), // Looking into the center of project rotunda
  new THREE.Vector3(0, 0.8, -116), // Looking directly into holographic neural brain
  new THREE.Vector3(0, 0.2, -155), // Looking at the central axis of exploded gyroscope
  new THREE.Vector3(0, 0.6, -192), // Looking into the grand hall of the Achievement Gallery
  new THREE.Vector3(0, 0.5, -230), // Looking at the radiant crystalline core singularity
]);

/**
 * Calculates camera position, lookAt target, banking roll, and active scene
 * for any normalized journey progress t (0.0 to 1.0).
 */
export function getCameraFrameAtProgress(progress: number): {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
  bankingAngle: number;
  fov: number;
  nearestAnchor: SceneAnchor;
  activeAnchor: SceneAnchor;
} {
  const clampedT = Math.max(0, Math.min(1, progress));

  // Interpolated 3D position along Catmull-Rom spline
  const position = cameraSplinePath.getPointAt(clampedT);

  // Interpolated lookAt target along focus spline
  const lookAt = lookAtSplinePath.getPointAt(clampedT);

  // Find nearest anchor to determine active scene and banking angle
  let nearestAnchor = SCENE_ANCHORS[0];
  let minDiff = 1.0;

  for (let i = 0; i < SCENE_ANCHORS.length; i++) {
    const diff = Math.abs(SCENE_ANCHORS[i].progress - clampedT);
    if (diff < minDiff) {
      minDiff = diff;
      nearestAnchor = SCENE_ANCHORS[i];
    }
  }

  // Smooth banking roll calculation
  let bankingAngle = nearestAnchor.bankingAngle;
  let fov = nearestAnchor.fov;

  return {
    position,
    lookAt,
    bankingAngle,
    fov,
    nearestAnchor,
    activeAnchor: nearestAnchor,
  };
}
