"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const GRID_WIDTH = 60;
const GRID_DEPTH = 34;
const SPACING = 0.34;

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const pointerRef = useRef(new THREE.Vector2(-10, -10));
  const scrollRef = useRef(0);

  const basePositions = useMemo(() => {
    const count = GRID_WIDTH * GRID_DEPTH;
    const positions = new Float32Array(count * 3);

    let i = 0;
    for (let x = 0; x < GRID_WIDTH; x += 1) {
      for (let z = 0; z < GRID_DEPTH; z += 1) {
        positions[i * 3] = (x - GRID_WIDTH / 2) * SPACING;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (z - GRID_DEPTH / 2) * SPACING;
        i += 1;
      }
    }

    return positions;
  }, []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = max > 0 ? window.scrollY / max : 0;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame(({ clock }) => {
    const mesh = pointsRef.current;

    if (!mesh) {
      return;
    }

    const positionAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const elapsed = clock.elapsedTime;
    const pointerWorldX = (pointerRef.current.x * (GRID_WIDTH * SPACING)) / 2;
    const pointerWorldZ = (-pointerRef.current.y * (GRID_DEPTH * SPACING)) / 2;
    const count = basePositions.length / 3;

    for (let i = 0; i < count; i += 1) {
      const bx = basePositions[i * 3];
      const bz = basePositions[i * 3 + 2];
      const dx = bx - pointerWorldX;
      const dz = bz - pointerWorldZ;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const ripple = Math.sin(elapsed * 1.2 + dist * 1.6) * Math.max(0, 1 - dist / 6) * 0.55;
      const scrollLift = Math.sin(bx * 0.4 + scrollRef.current * Math.PI * 2) * scrollRef.current * 0.3;

      positionAttr.setY(i, ripple + scrollLift);
    }

    positionAttr.needsUpdate = true;
    mesh.rotation.y = scrollRef.current * 0.4;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={basePositions}
          count={basePositions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#b26cff"
        depthWrite={false}
        opacity={0.7}
        size={0.045}
        sizeAttenuation
        transparent
      />
    </points>
  );
}

export function HeroParticleGrid() {
  return (
    <div className="opal-hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 5, 8], fov: 45 }}
        dpr={[1, 1.5]}
        onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
      >
        <ParticleField />
      </Canvas>
    </div>
  );
}
