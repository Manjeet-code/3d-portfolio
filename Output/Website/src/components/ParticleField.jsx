import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count, color }) {
  const points = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 4 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.025;
      points.current.rotation.x += delta * 0.006;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={color}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function DataSphere({ pointer }) {
  const mesh = useRef();

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.08;
    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      pointer.current.y * 0.3,
      0.04
    );
    mesh.current.rotation.z = THREE.MathUtils.lerp(
      mesh.current.rotation.z,
      -pointer.current.x * 0.2,
      0.04
    );
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[2.4, 1]} />
      <meshBasicMaterial
        color="#00f5ff"
        wireframe
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

function Rig({ pointer }) {
  useFrame(({ camera }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.current.x * 0.6, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -pointer.current.y * 0.4, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/**
 * Full-bleed canvas: drifting particle starfield + a slowly tilting
 * wireframe icosahedron ("data sphere"), gently reactive to pointer position.
 */
export default function ParticleField({ particleCount = 1400, dpr = [1, 2], reduced = false }) {
  const pointer = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  return (
    <div
      className="absolute inset-0"
      onPointerMove={reduced ? undefined : handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 9], fov: 50 }}
        gl={{ antialias: false, alpha: true }}
      >
        <Particles count={particleCount} color="#9d4dff" />
        <DataSphere pointer={pointer} />
        {!reduced && <Rig pointer={pointer} />}
      </Canvas>
    </div>
  );
}