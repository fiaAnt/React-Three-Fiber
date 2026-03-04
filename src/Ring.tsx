import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Ring({ radius = 8.5, thickness = 1, position = [0, 0, 0] }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <ringGeometry
        args={[radius - thickness / 2, radius + thickness / 2, 64]}
      />
      <meshStandardMaterial color="#9cbdd5" side={2} />
    </mesh>
  );
}

export default Ring;
