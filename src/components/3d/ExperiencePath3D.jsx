import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CircuitTrajectory = ({ progressRef }) => {
  const lineRef = useRef();
  const pulseRef = useRef();
  const { camera } = useThree();

  // Create a 3D spline curve representing the timeline path
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3D([
      new THREE.Vector3(0, 5, 0),
      new THREE.Vector3(-1.2, 2.5, 0.8),
      new THREE.Vector3(1.2, 0, -0.5),
      new THREE.Vector3(-0.8, -2.5, 0.5),
      new THREE.Vector3(0, -5, 0),
    ]);
  }, []);

  const curvePoints = useMemo(() => {
    return curve.getPoints(120);
  }, [curve]);

  const curveGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(curvePoints);
  }, [curvePoints]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const progress = progressRef.current;

    // Camera tracks along the path based on scroll progress
    const targetY = THREE.MathUtils.lerp(3.5, -3.5, progress);
    const targetZ = THREE.MathUtils.lerp(7, 5.5, Math.sin(progress * Math.PI));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.lookAt(0, targetY - 0.5, 0);

    // Traveling glowing energy packet along curve
    if (pulseRef.current) {
      const pulseT = (progress * 0.8 + t * 0.15) % 1;
      const point = curve.getPointAt(pulseT);
      pulseRef.current.position.copy(point);
    }
  });

  return (
    <group>
      {/* Illuminated 3D Trajectory Tube / Line */}
      <primitive object={new THREE.Line(curveGeometry, new THREE.LineBasicMaterial({
        color: "#38bdf8",
        transparent: true,
        opacity: 0.5,
        linewidth: 2,
      }))} />

      {/* Traveling Energy Pulse Sphere */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={2}
        />
        <pointLight color="#38bdf8" intensity={2} distance={3} />
      </mesh>

      {/* Milestone Nodes */}
      {[0.1, 0.5, 0.9].map((p, idx) => {
        const pt = curve.getPointAt(p);
        return (
          <group key={idx} position={pt}>
            <mesh>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshBasicMaterial color="#a855f7" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.26, 0.02, 8, 32]} />
              <meshBasicMaterial color="#c084fc" transparent opacity={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const ExperiencePath3D = () => {
  const containerRef = useRef();
  const progressRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[450px] relative pointer-events-none">
      <Canvas
        camera={{ position: [0, 3.5, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#60a5fa" />
        <CircuitTrajectory progressRef={progressRef} />
      </Canvas>
    </div>
  );
};
