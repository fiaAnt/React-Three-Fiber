import React, { useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';

function RollingSphere({
  ringRadius = 8.5,
  speed = 0.5,
  height = 0.5,
  textureUrl = null,
  children = null,
  planetSize = 0.5,
  quality = 32,
}) {
  const sphereRef = useRef();

  const texture = textureUrl ? useLoader(TextureLoader, textureUrl) : null;
  const sphereArgs = [planetSize, quality, quality];

  useFrame(({ clock }) => {
    if (sphereRef.current) {
      const time = clock.getElapsedTime() * speed;

      const x = Math.cos(time) * ringRadius;
      const z = -Math.sin(time) * ringRadius;

      sphereRef.current.position.set(x, height, z);
      sphereRef.current.rotation.y += 0.05;
    }
  });

  return (
    <group ref={sphereRef}>
      <mesh>
        <sphereGeometry args={sphereArgs} />
        <meshStandardMaterial map={texture} />
      </mesh>
      {children}
    </group>
  );
}

export default RollingSphere;
