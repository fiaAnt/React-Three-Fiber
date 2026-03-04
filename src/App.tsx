import React, { useEffect } from 'react';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Ring from './Ring';
import RollingSphere from './RollingSphere';
import Sun from './Sun';
import SaturnRing from './SaturnRing';
import Moon from './Moon';
import mercury from './images/mercury.png';
import venus from './images/venus.png';
import earth from './images/earth.png';
import mars from './images/mars.png';
import jupiter from './images/jupiter.png';
import saturn from './images/saturn.png';
import uranus from './images/uranus.png';
import neptun from './images/neptun.png';
import backgroundImage from './images/background.jpg';
import { TextureLoader } from 'three';

function Background() {
  const { scene } = useThree();
  const texture = useLoader(TextureLoader, backgroundImage);

  useEffect(() => {
    scene.background = texture;
  }, [scene, texture]);

  return null;
}

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas
        camera={{
          position: [20, 10, 25],
          far: 1000,
        }}
      >
        <Background />
        <OrbitControls />
        <ambientLight color="#d25532" intensity={0.1} />
        <directionalLight position={[5, 10, 5]} intensity={0.9} castShadow />
        <pointLight position={[0, 5, 0]} intensity={10} />
        <pointLight position={[3, 2, 3]} intensity={8} color="#ff7b00" />

        <Sun />

        <Ring radius={4.5} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={4.5}
          speed={1.2}
          textureUrl={mercury}
          planetSize={0.3}
        />

        <Ring radius={6} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={6}
          speed={0.5}
          textureUrl={venus}
          planetSize={0.5}
        />

        <Ring radius={7.5} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={7.5}
          speed={0.3}
          textureUrl={earth}
          planetSize={0.5}
        >
          <Moon earthRadius={7.5} speed={4} />
        </RollingSphere>

        <Ring radius={9} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={9}
          speed={0.2}
          textureUrl={mars}
          planetSize={0.4}
        />

        <Ring radius={10.5} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={10.5}
          speed={0.12}
          textureUrl={jupiter}
          planetSize={0.9}
        />

        <Ring radius={12.5} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={12.5}
          speed={0.1}
          textureUrl={saturn}
          planetSize={0.9}
        >
          <SaturnRing />
        </RollingSphere>

        <Ring radius={14.5} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={14.5}
          speed={0.02}
          textureUrl={uranus}
          planetSize={0.7}
        />

        <Ring radius={16} thickness={0.1} position={[0, 0.4, 0]} />
        <RollingSphere
          ringRadius={16}
          speed={0.01}
          textureUrl={neptun}
          planetSize={0.6}
        />
      </Canvas>
    </div>
  );
}

export default App;
