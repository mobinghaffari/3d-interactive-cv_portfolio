
import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import type { Section, Skill, Project, Experience, Education } from '../types';

interface CardProps {
  section: Section;
  position: [number, number, number];
  rotation: [number, number, number];
}

const Card: React.FC<CardProps> = ({ section, position, rotation }) => {
  const cardWidth = 2.4;
  const cardHeight = 2.4;
  const cardDepth = 0.1;

  const renderContent = () => {
    switch (section.id) {
      case 'about':
        return (
          <>
            <Text position={[0, 0.7, 0.06]} fontSize={0.2} color="white" anchorX="center" anchorY="middle">{section.data.name}</Text>
            <Text position={[0, 0.45, 0.06]} fontSize={0.12} color="#9ca3af" anchorX="center" anchorY="middle">{section.data.title}</Text>
            <Text position={[0, -0.2, 0.06]} fontSize={0.09} color="white" maxWidth={cardWidth - 0.4} textAlign="center" anchorX="center" anchorY="middle">{section.data.bio}</Text>
          </>
        );
      case 'skills':
        return (
          <group>
            {(section.data as Skill[]).map((skill, index) => (
              <group key={skill.name} position={[-0.7 + (index % 3) * 0.7, 0.3 - Math.floor(index / 3) * 0.7, 0.06]}>
                <Text position={[0, -0.2, 0]} fontSize={0.1} color="white" anchorX="center">{skill.name}</Text>
              </group>
            ))}
          </group>
        );
      case 'projects':
        return (
          <group>
            {(section.data as Project[]).map((project, index) => (
              <group key={project.title} position={[0, 0.7 - index * 0.7, 0.06]}>
                <Text position={[0, 0.1, 0]} fontSize={0.12} color="white" anchorX="center" anchorY="middle" fontStyle="bold">{project.title}</Text>
                <Text position={[0, -0.05, 0]} fontSize={0.08} color="#d1d5db" maxWidth={cardWidth-0.4} textAlign="center" anchorX="center" anchorY="middle">{project.description}</Text>
              </group>
            ))}
          </group>
        );
      case 'experience':
         return (
             <group>
                {(section.data as Experience[]).map((exp, index) => (
                    <group key={exp.company} position={[0, 0.7 - index * 1.0, 0.06]}>
                        <Text position={[0, 0.15, 0]} fontSize={0.12} color="white" anchorX="center">{exp.role}</Text>
                        <Text position={[0, 0, 0]} fontSize={0.1} color="#a5b4fc" anchorX="center">{exp.company} | {exp.period}</Text>
                        <Text position={[0, -0.2, 0]} fontSize={0.08} color="#d1d5db" maxWidth={cardWidth-0.4} textAlign="center" anchorX="center">{exp.description}</Text>
                    </group>
                ))}
            </group>
        )
       case 'education':
         return (
             <group>
                {(section.data as Education[]).map((edu, index) => (
                    <group key={edu.institution} position={[0, 0.4 - index * 0.8, 0.06]}>
                        <Text position={[0, 0.1, 0]} fontSize={0.15} color="white" anchorX="center">{edu.degree}</Text>
                        <Text position={[0, -0.1, 0]} fontSize={0.1} color="#a5b4fc" anchorX="center">{edu.institution}</Text>
                        <Text position={[0, -0.25, 0]} fontSize={0.08} color="#d1d5db" anchorX="center">{edu.period}</Text>
                    </group>
                ))}
            </group>
        )
      case 'contact':
        return (
            <group>
                <Text position={[0, 0.6, 0.06]} fontSize={0.12} color="white" anchorX="center">Email: {section.data.email}</Text>
                <Text position={[0, 0.2, 0.06]} fontSize={0.12} color="white" anchorX="center">LinkedIn: {section.data.linkedin}</Text>
                <Text position={[0, -0.2, 0.06]} fontSize={0.12} color="white" anchorX="center">GitHub: {section.data.github}</Text>
            </group>
        )
      default:
        return null;
    }
  };

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[cardWidth, cardHeight, cardDepth]} radius={0.05}>
         <meshStandardMaterial color="#1f2937" emissive="#111827" roughness={0.2} metalness={0.5} />
      </RoundedBox>
      <Text
        position={[0, 1, 0.06]}
        fontSize={0.25}
        color="#a5b4fc"
        anchorX="center"
        anchorY="middle"
      >
        {section.title}
      </Text>
      {renderContent()}
    </group>
  );
};

export default Card;
