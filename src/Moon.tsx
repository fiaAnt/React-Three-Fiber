import React, { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import moonTexture from './images/moon.png';

function Moon({ earthRadius = 7.5, speed = 2 }) {
  const moonRef = useRef();
  const texture = useLoader(TextureLoader, moonTexture);

  useFrame(({ clock }) => {
    if (moonRef.current) {
      const time = clock.getElapsedTime() * speed;

      const moonOrbitRadius = 1.2;
      const x = Math.cos(time) * -moonOrbitRadius;
      const z = Math.sin(time) * moonOrbitRadius;

      moonRef.current.position.set(x, 0.2, z);
    }
  });

  return (
    <mesh ref={moonRef}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial map={texture} color="#aaaaaa" roughness={0.8} />
    </mesh>
  );
}

export default Moon;
