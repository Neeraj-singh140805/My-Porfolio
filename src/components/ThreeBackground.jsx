import { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * THE SECRET CORE — 3D Mechanical Energy Core Background
 * - Central mysterious mechanical structure with faceted armor and pulsing crystalline heart
 * - Multiple independently rotating mirror-chrome and titanium rings
 * - Segmented mechanical brackets and iris aperture blades
 * - Subtle circulating electric-blue energy stream
 * - Coordinated orbital mechanical satellites
 * - Mouse parallax and vertical scroll depth tracking
 */

export const ThreeBackground = () => {
  const coreGroupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const ring4Ref = useRef();
  const crystalCoreRef = useRef();
  const coreLightRef = useRef();
  const irisBladesRef = useRef();
  const energyPointsRef = useRef();
  const satellitesGroupRef = useRef();

  const { camera } = useThree();

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRatio = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRatio.current = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Closed 3D orbital conduits for energy stream
  const { energySplines, particleData } = useMemo(() => {
    const spline1 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 2.8, 0),
        new THREE.Vector3(2.5, 1.6, 1.4),
        new THREE.Vector3(3.4, 0, 0),
        new THREE.Vector3(2.2, -1.8, -1.5),
        new THREE.Vector3(0, -2.8, 0),
        new THREE.Vector3(-2.2, -1.8, 1.5),
        new THREE.Vector3(-3.4, 0, 0),
        new THREE.Vector3(-2.5, 1.6, -1.4),
      ],
      true
    );

    const spline2 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 0, 3.8),
        new THREE.Vector3(2.2, 2.0, 1.6),
        new THREE.Vector3(3.8, 0, 0),
        new THREE.Vector3(1.8, -2.2, -1.8),
        new THREE.Vector3(0, 0, -3.8),
        new THREE.Vector3(-2.2, -2.0, -1.6),
        new THREE.Vector3(-3.8, 0, 0),
        new THREE.Vector3(-1.8, 2.2, 1.8),
      ],
      true
    );

    const spline3 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(4.8, 0, 0),
        new THREE.Vector3(3.0, 2.6, -1.2),
        new THREE.Vector3(0, 4.4, 0),
        new THREE.Vector3(-3.0, 2.6, 1.2),
        new THREE.Vector3(-4.8, 0, 0),
        new THREE.Vector3(-3.0, -2.6, -1.2),
        new THREE.Vector3(0, -4.4, 0),
        new THREE.Vector3(3.0, -2.6, 1.2),
      ],
      true
    );

    const splines = [spline1, spline2, spline3];
    const count = 78;
    const positions = new Float32Array(count * 3);
    const meta = [];

    for (let i = 0; i < count; i++) {
      const sIdx = i % 3;
      const t = Math.random();
      const speed = 0.045 + (i % 5) * 0.012;
      const seed = Math.random() * Math.PI * 2;
      meta.push({ splineIdx: sIdx, t, speed, seed });
    }

    return { energySplines: splines, particleData: { positions, meta, count } };
  }, []);

  const satellites = useMemo(() => {
    return [
      { radius: 3.2, speed: 0.38, size: [0.18, 0.12, 0.28] },
      { radius: 4.2, speed: -0.28, size: [0.22, 0.14, 0.22] },
      { radius: 5.1, speed: 0.22, size: [0.16, 0.18, 0.24] },
      { radius: 6.0, speed: -0.16, size: [0.24, 0.15, 0.32] },
    ];
  }, []);

  const ring1Brackets = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => (i / 8) * Math.PI * 2);
  }, []);

  const ring2Brackets = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => (i / 12) * Math.PI * 2);
  }, []);

  const ring3Brackets = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => (i / 16) * Math.PI * 2);
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, 0.05);

    const targetCamY = 1.2 - scrollRatio.current * 4.5;
    const targetCamZ = 13.5 + scrollRatio.current * 4.0;
    const targetCamRotX = -0.06 + scrollRatio.current * 0.18;

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.045);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.045);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, targetCamRotX, 0.045);

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y = mouse.current.x * 0.15 + Math.sin(time * 0.08) * 0.04;
      coreGroupRef.current.rotation.x = -mouse.current.y * 0.12 + Math.cos(time * 0.07) * 0.03;
      coreGroupRef.current.position.y = Math.sin(time * 0.4) * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.32;
      ring1Ref.current.rotation.y = Math.sin(time * 0.15) * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -time * 0.25;
      ring2Ref.current.rotation.x = -0.4 + Math.cos(time * 0.18) * 0.1;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = time * 0.18;
      ring3Ref.current.rotation.z = 0.35 + Math.sin(time * 0.12) * 0.08;
    }

    if (ring4Ref.current) {
      ring4Ref.current.rotation.z = -time * 0.11;
    }

    if (crystalCoreRef.current) {
      const pulse = 1.0 + Math.sin(time * 2.2) * 0.055;
      crystalCoreRef.current.scale.set(pulse, pulse, pulse);
      crystalCoreRef.current.rotation.y = time * 0.4;
      crystalCoreRef.current.rotation.x = time * 0.25;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 18 + Math.sin(time * 2.2) * 8;
    }

    if (irisBladesRef.current) {
      const aperture = Math.sin(time * 0.9) * 0.12;
      irisBladesRef.current.children.forEach((child, idx) => {
        child.rotation.z = idx * (Math.PI / 4) + aperture;
      });
    }

    if (energyPointsRef.current) {
      const posArray = energyPointsRef.current.geometry.attributes.position.array;
      const { meta } = particleData;

      for (let i = 0; i < particleData.count; i++) {
        const item = meta[i];
        item.t = (item.t + item.speed * 0.008) % 1.0;
        const curve = energySplines[item.splineIdx];
        const pt = curve.getPointAt(item.t);

        const spiralX = Math.sin(time * 3.5 + item.seed) * 0.06;
        const spiralY = Math.cos(time * 3.5 + item.seed) * 0.06;

        posArray[i * 3] = pt.x + spiralX;
        posArray[i * 3 + 1] = pt.y + spiralY;
        posArray[i * 3 + 2] = pt.z;
      }

      energyPointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (satellitesGroupRef.current) {
      satellitesGroupRef.current.children.forEach((child, i) => {
        const sat = satellites[i];
        const angle = time * sat.speed;
        child.position.x = Math.cos(angle) * sat.radius;
        child.position.z = Math.sin(angle) * sat.radius;
        child.position.y = Math.sin(angle * 2) * (sat.radius * 0.15);
        child.rotation.y = angle + Math.PI / 2;
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#0D1527" />
      <directionalLight position={[10, 14, 8]} intensity={2.4} color="#70DFFF" />
      <directionalLight position={[-12, -10, -6]} intensity={1.8} color="#287BFF" />
      <directionalLight position={[0, 16, 4]} intensity={1.1} color="#F1F5F9" />

      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0]}
        color="#70DFFF"
        intensity={20}
        distance={18}
      />
      <pointLight position={[0, 0, 1.5]} color="#287BFF" intensity={15} distance={12} />

      <group ref={coreGroupRef} position={[0, 0, 0]}>
        {/* Central Mechanical Core */}
        <group>
          <mesh>
            <dodecahedronGeometry args={[1.45, 0]} />
            <meshStandardMaterial
              color="#0B111E"
              metalness={0.94}
              roughness={0.22}
            />
          </mesh>

          <mesh scale={1.04}>
            <icosahedronGeometry args={[1.42, 0]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.96}
              roughness={0.15}
              wireframe={true}
            />
          </mesh>

          {Array.from({ length: 4 }).map((_, i) => {
            const rotZ = (i * Math.PI) / 2;
            return (
              <group key={i} rotation={[0, 0, rotZ]}>
                <mesh position={[0, 1.8, 0]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.9, 16]} />
                  <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[0, 2.2, 0]}>
                  <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
                  <meshPhysicalMaterial
                    color="#F1F5F9"
                    metalness={0.98}
                    roughness={0.05}
                    clearcoat={1.0}
                  />
                </mesh>
              </group>
            );
          })}

          <group ref={irisBladesRef}>
            {Array.from({ length: 8 }).map((_, i) => (
              <group key={i} rotation={[0, 0, (i / 8) * Math.PI * 2]}>
                <mesh position={[0, 1.35, 0]} rotation={[0, 0, 0.3]}>
                  <boxGeometry args={[0.12, 0.55, 0.04]} />
                  <meshPhysicalMaterial
                    color="#CBD5E1"
                    metalness={0.98}
                    roughness={0.08}
                    clearcoat={1.0}
                  />
                </mesh>
              </group>
            ))}
          </group>

          <group ref={crystalCoreRef}>
            <mesh>
              <octahedronGeometry args={[1.05, 0]} />
              <meshPhysicalMaterial
                color="#E0F2FE"
                metalness={0.92}
                roughness={0.06}
                transmission={0.55}
                thickness={0.9}
                clearcoat={1.0}
                reflectivity={1.0}
              />
            </mesh>

            <mesh scale={1.06}>
              <octahedronGeometry args={[1.05, 0]} />
              <meshBasicMaterial color="#70DFFF" wireframe />
            </mesh>

            <mesh scale={0.62}>
              <boxGeometry args={[0.9, 0.9, 0.9]} />
              <meshStandardMaterial
                color="#0A1628"
                emissive="#287BFF"
                emissiveIntensity={3.8}
                metalness={0.9}
                roughness={0.1}
              />
            </mesh>
          </group>
        </group>

        {/* Ring 01: Inner Heavy Mirror-Chrome Gimbal */}
        <group ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
          <mesh>
            <torusGeometry args={[2.6, 0.085, 32, 100]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              metalness={0.99}
              roughness={0.03}
              clearcoat={1.0}
            />
          </mesh>
          {ring1Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 2.6, Math.sin(angle) * 2.6, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.14, 0.22, 0.18]} />
              <meshStandardMaterial color="#1E293B" metalness={0.92} roughness={0.18} />
            </mesh>
          ))}
        </group>

        {/* Ring 02: Mid Polished Steel Gyro */}
        <group ref={ring2Ref} rotation={[-0.5, 0.7, 0]}>
          <mesh>
            <torusGeometry args={[3.8, 0.075, 32, 100]} />
            <meshPhysicalMaterial
              color="#CBD5E1"
              metalness={0.96}
              roughness={0.06}
              clearcoat={1.0}
            />
          </mesh>
          {ring2Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 3.8, Math.sin(angle) * 3.8, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.11, 0.18, 0.14]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#70DFFF" : "#334155"}
                emissive={i % 2 === 0 ? "#287BFF" : "#000000"}
                emissiveIntensity={i % 2 === 0 ? 0.9 : 0}
                metalness={0.92}
                roughness={0.12}
              />
            </mesh>
          ))}
        </group>

        {/* Ring 03: Outer Segmented Caliper Ring */}
        <group ref={ring3Ref} rotation={[1.1, -0.4, 0.2]}>
          <mesh>
            <torusGeometry args={[5.1, 0.065, 32, 120]} />
            <meshPhysicalMaterial
              color="#94A3B8"
              metalness={0.93}
              roughness={0.1}
              clearcoat={0.8}
            />
          </mesh>
          {ring3Brackets.map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 5.1, Math.sin(angle) * 5.1, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.08, 0.25, 0.12]} />
              <meshStandardMaterial color="#0F172A" metalness={0.95} roughness={0.15} />
            </mesh>
          ))}
        </group>

        {/* Ring 04: Equatorial Horizon Guide Ring */}
        <group ref={ring4Ref} rotation={[0, 0, 0]}>
          <mesh>
            <torusGeometry args={[6.5, 0.045, 24, 120]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 6.5, Math.sin(angle) * 6.5, 0]}
                rotation={[0, 0, angle]}
              >
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial
                  color="#70DFFF"
                  emissive="#287BFF"
                  emissiveIntensity={2.5}
                />
              </mesh>
            );
          })}
        </group>

        {/* Energy Pulse Stream */}
        <points ref={energyPointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={particleData.positions}
              count={particleData.count}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.11}
            color="#70DFFF"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        {/* Coordinated Mechanical Satellites */}
        <group ref={satellitesGroupRef}>
          {satellites.map((sat, i) => (
            <group key={i}>
              <mesh>
                <boxGeometry args={sat.size} />
                <meshPhysicalMaterial
                  color="#CBD5E1"
                  metalness={0.98}
                  roughness={0.06}
                  clearcoat={1.0}
                />
              </mesh>
              <mesh position={[0, 0, sat.size[2] / 2 + 0.02]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshStandardMaterial
                  color="#70DFFF"
                  emissive="#70DFFF"
                  emissiveIntensity={3.0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </>
  );
};
