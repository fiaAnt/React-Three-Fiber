import React from 'react';

function SaturnRing({ size = 1.2 }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[1.2, 1, 32, 100]} />
      <meshStandardMaterial
        color="#c2b280"
        emissive="#332211"
        roughness={0.9}
        metalness={0.3}
        transparent={true}
        opacity={0.7}
        side={2}
      />
    </mesh>
  );
}

export default SaturnRing;
