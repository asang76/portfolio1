"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type PointerState = {
  active: boolean;
  x: number;
  y: number;
};

type HomeParticleFieldProps = {
  pointer: PointerState;
  scrollProgress: number;
};

function VoxelSphere({ pointer, scrollProgress }: HomeParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const pointerRef = useRef(new THREE.Vector3(0, 0, 0));
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  const voxels = useMemo(() => {
    const points: Array<{
      base: THREE.Vector3;
      normal: THREE.Vector3;
      color: THREE.Color;
      seed: number;
      scale: number;
    }> = [];
    const latSteps = 44;
    const lonSteps = 44;

    for (let lat = 0; lat < latSteps; lat += 1) {
      const v = lat / (latSteps - 1);
      const phi = v * Math.PI;

      for (let lon = 0; lon < lonSteps; lon += 1) {
        const u = lon / lonSteps;
        const theta = u * Math.PI * 2;
        const radius = 1.55 + Math.sin(theta * 6) * 0.03 + Math.cos(phi * 5) * 0.03;
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.cos(phi);
        const z = radius * Math.sin(phi) * Math.sin(theta);
        const base = new THREE.Vector3(x, y, z);
        const normal = base.clone().normalize();
        const shade = 0.05 + ((lat + lon) % 6) * 0.015;

        points.push({
          base,
          normal,
          color: new THREE.Color(
            Math.max(0.005, shade * 0.18),
            Math.max(0.005, shade * 0.18),
            Math.max(0.005, shade * 0.2)
          ),
          seed: Math.random() * Math.PI * 2,
          scale: 0.085 + Math.random() * 0.018
        });
      }
    }

    return points;
  }, []);

  useFrame((state, delta) => {
    const mesh = meshRef.current;

    if (!mesh) {
      return;
    }

    pointerRef.current.x = THREE.MathUtils.damp(
      pointerRef.current.x,
      pointer.x * 2.2,
      4,
      delta
    );
    pointerRef.current.y = THREE.MathUtils.damp(
      pointerRef.current.y,
      pointer.y * 2.2,
      4,
      delta
    );

    const elapsed = state.clock.elapsedTime;

    for (let i = 0; i < voxels.length; i += 1) {
      const voxel = voxels[i];
      const base = voxel.base;
      const dx = base.x - pointerRef.current.x;
      const dy = base.y - pointerRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const influence = pointer.active ? Math.max(0, 1 - distance / 0.72) : 0;
      const ripple = Math.sin(elapsed * 1.6 + voxel.seed) * 0.03;
      const scrollWarp = Math.sin(scrollProgress * Math.PI * 2 + voxel.seed) * 0.08;
      const lift = influence * influence * (0.42 + scrollProgress * 0.18);

      tempObject.position.copy(base);
      tempObject.position.addScaledVector(voxel.normal, ripple + scrollWarp + lift);

      tempObject.rotation.set(
        voxel.normal.y * (0.8 + influence * 0.9),
        elapsed * 0.18 + voxel.normal.x * 0.9 + influence * 0.6,
        voxel.normal.z * (0.6 + influence * 0.8)
      );

      const scaleBoost = 1 + influence * 0.45;
      tempObject.scale.setScalar(voxel.scale * scaleBoost);
      tempObject.updateMatrix();
      mesh.setMatrixAt(i, tempObject.matrix);

      tempColor.copy(voxel.color).offsetHSL(0, 0, influence * 0.09);
      mesh.setColorAt(i, tempColor);
    }

    mesh.instanceMatrix.needsUpdate = true;

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }

    mesh.rotation.y = elapsed * 0.22 + scrollProgress * 1.1;
    mesh.rotation.x = 0.35 + Math.sin(elapsed * 0.35) * 0.08 + scrollProgress * 0.22;
    mesh.rotation.z = Math.cos(elapsed * 0.25) * 0.05;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, voxels.length]} position={[0.9, 0.2, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial metalness={0.15} roughness={0.92} />
    </instancedMesh>
  );
}

export function HomeParticleField({
  pointer,
  scrollProgress
}: HomeParticleFieldProps) {
  return (
    <div className="particle-stage" aria-hidden="true">
      <Canvas camera={{ fov: 34, position: [0, 0, 8.5] }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.55} />
        <directionalLight intensity={1.6} position={[3, 2, 5]} />
        <directionalLight intensity={0.35} position={[-4, -2, 2]} color="#7a92b5" />
        <pointLight intensity={0.55} position={[0, 2, 4]} color="#f3f0e6" />
        <VoxelSphere pointer={pointer} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
