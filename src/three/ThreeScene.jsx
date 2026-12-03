import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import FloatingObjects from './FloatingObjects';

const ThreeScene = () => {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none opacity-80 dark:opacity-90">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <FloatingObjects />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ThreeScene;