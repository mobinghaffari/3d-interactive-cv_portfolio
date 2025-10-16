
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { SECTIONS } from '../constants';
import Card from './Card';
import type { SectionId } from '../types';

interface PortfolioCubeProps {
  activeSection: SectionId;
}

const PortfolioCube: React.FC<PortfolioCubeProps> = ({ activeSection }) => {
  const cubeRef = useRef<THREE.Group>(null);

  const faceRotations = useMemo(() => ({
    about: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)), // Front
    skills: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)), // Left
    experience: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI, 0)), // Back
    projects: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)), // Right
    education: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), // Top
    contact: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)), // Bottom
  }), []);

  useFrame(() => {
    if (cubeRef.current) {
      const targetQuaternion = faceRotations[activeSection];
      cubeRef.current.quaternion.slerp(targetQuaternion, 0.1);
    }
  });

  const cubeSize = 2.5;

  return (
    <group ref={cubeRef}>
      {/* Front Face - About */}
      <Card section={SECTIONS[0]} position={[0, 0, cubeSize / 2]} rotation={[0, 0, 0]} />
      {/* Left Face - Skills */}
      <Card section={SECTIONS[1]} position={[-cubeSize / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
      {/* Back Face - Experience */}
      <Card section={SECTIONS[2]} position={[0, 0, -cubeSize / 2]} rotation={[0, Math.PI, 0]} />
      {/* Right Face - Projects */}
      <Card section={SECTIONS[3]} position={[cubeSize / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      {/* Top Face - Education */}
      <Card section={SECTIONS[4]} position={[0, cubeSize / 2, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      {/* Bottom Face - Contact */}
      <Card section={SECTIONS[5]} position={[0, -cubeSize / 2, 0]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
};

export default PortfolioCube;
