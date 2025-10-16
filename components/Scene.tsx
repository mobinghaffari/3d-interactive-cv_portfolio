
import React, { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import PortfolioCube from './PortfolioCube';
import { SectionId } from '../types';

interface SceneProps {
  activeSection: SectionId;
}

const Scene: React.FC<SceneProps> = ({ activeSection }) => {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.75]}>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <PortfolioCube activeSection={activeSection} />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={3 * Math.PI / 4}
      />

      <EffectComposer>
        <Bloom 
          intensity={0.4} 
          luminanceThreshold={0.5} 
          luminanceSmoothing={0.9} 
          height={300} 
        />
      </EffectComposer>
    </Canvas>
  );
};

export default Scene;
