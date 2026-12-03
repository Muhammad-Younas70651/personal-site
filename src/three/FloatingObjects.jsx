import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Icosahedron, Torus } from '@react-three/drei';
import { useTheme } from '../hooks/useTheme';

const FloatingObjects = () => {
  const { theme } = useTheme();
  const mainShapeRef = useRef();
  const ringRef = useRef();

  const primaryColor = theme === 'dark' ? '#3B82F6' : '#2563EB';
  const accentColor = theme === 'dark' ? '#06B6D4' : '#0284C7';

  useFrame((state, delta) => {
    if (mainShapeRef.current) {
      mainShapeRef.current.rotation.x += delta * 0.15;
      mainShapeRef.current.rotation.y += delta * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.12;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
  });

  return (
    <group>
      <ambientLight intensity={theme === 'dark' ? 0.6 : 1.1} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color={primaryColor} />
      <pointLight position={[-5, -5, -5]} intensity={1} color={accentColor} />

      <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
        <Icosahedron ref={mainShapeRef} args={[1.6, 4]} position={[2.4, 0.2, -1]}>
          <MeshDistortMaterial
            color={primaryColor}
            attach="material"
            distort={0.35}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            wireframe={theme === 'dark'}
          />
        </Icosahedron>
      </Float>

      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1}>
        <Torus ref={ringRef} args={[1.1, 0.04, 16, 100]} position={[-2.6, -0.8, -2]}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={theme === 'dark' ? 0.6 : 0.2}
            roughness={0.3}
            metalness={0.9}
          />
        </Torus>
      </Float>
    </group>
  );
};

export default FloatingObjects;