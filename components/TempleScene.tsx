
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// ========================================
// TEMPLE COLOUR PALETTE
// ========================================

const sculptureColors = [
  "#E7B45F",
  "#D78C75",
  "#A8C9BA",
  "#E7D09A",
  "#B99AC5",
];

const levels = [
  { width: 4.8, height: 0.8, color: "#DDA34F", count: 7 },
  { width: 4.2, height: 0.8, color: "#D77991", count: 6 },
  { width: 3.7, height: 0.75, color: "#59B8AC", count: 6 },
  { width: 3.1, height: 0.7, color: "#E7C77B", count: 5 },
  { width: 2.5, height: 0.65, color: "#CA7891", count: 4 },
  { width: 1.9, height: 0.6, color: "#64B6AE", count: 3 },
];

// ========================================
// DEITY-INSPIRED DECORATIVE SCULPTURES
// ========================================

function DeitySculpture({
  position,
  variant = 0,
}: {
  position: [number, number, number];
  variant?: number;
}) {
  const color = sculptureColors[variant % sculptureColors.length];

  return (
    <group position={position}>
      <mesh position={[0, -0.19, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.2]} />
        <meshStandardMaterial color="#A66C39" />
      </mesh>

      <mesh>
        <cylinderGeometry args={[0.1, 0.14, 0.3, 12]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[0, 0.23, 0]}>
        <sphereGeometry args={[0.105, 16, 16]} />
        <meshStandardMaterial color="#E9BB82" />
      </mesh>

      <mesh position={[0, 0.36, 0]}>
        <coneGeometry args={[0.12, 0.18, 8]} />
        <meshStandardMaterial color="#D6A442" />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.15, 0.04, 0.01]}
          rotation={[0, 0, side * 0.65]}
        >
          <capsuleGeometry args={[0.035, 0.16, 4, 8]} />
          <meshStandardMaterial color="#E9BB82" />
        </mesh>
      ))}

      <mesh position={[0, 0.18, -0.06]}>
        <torusGeometry args={[0.16, 0.025, 8, 24]} />
        <meshStandardMaterial color="#F3D080" metalness={0.5} />
      </mesh>
    </group>
  );
}

// ========================================
// DECORATIVE TEMPLE ARCH
// ========================================

function OrnamentalArch({
  position,
  width,
}: {
  position: [number, number, number];
  width: number;
}) {
  return (
    <group position={position}>
      <mesh>
        <torusGeometry
          args={[width / 2, 0.055, 10, 32, Math.PI]}
        />
        <meshStandardMaterial color="#E9C477" metalness={0.3} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * width / 2, -0.04, 0]}
        >
          <boxGeometry args={[0.11, 0.32, 0.12]} />
          <meshStandardMaterial color="#A97542" />
        </mesh>
      ))}
    </group>
  );
}

// ========================================
// DECORATIVE PILLARS
// ========================================

function DecorativePillar({
  position,
  height,
}: {
  position: [number, number, number];
  height: number;
}) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.075, 0.11, height, 8]} />
        <meshStandardMaterial color="#E7C88E" />
      </mesh>

      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[0.28, 0.11, 0.28]} />
        <meshStandardMaterial color="#AD753E" />
      </mesh>

      <mesh position={[0, -height / 2, 0]}>
        <boxGeometry args={[0.28, 0.11, 0.28]} />
        <meshStandardMaterial color="#AD753E" />
      </mesh>
    </group>
  );
}

// ========================================
// MAIN TEMPLE GOPURAM
// ========================================

function Gopuram() {
  return (
    <group position={[0, -3.2, 0]} scale={1.1}>
      {/* Foundation */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5.7, 0.4, 2]} />
        <meshStandardMaterial color="#A97743" />
      </mesh>

      <mesh position={[0, 0.23, 0]}>
        <boxGeometry args={[5.35, 0.13, 2.05]} />
        <meshStandardMaterial color="#EBD092" />
      </mesh>

      {/* Temple entrance */}
      <mesh position={[0, 0.85, 0.48]}>
        <boxGeometry args={[1.8, 1.15, 0.15]} />
        <meshStandardMaterial color="#A87842" />
      </mesh>

      <mesh position={[0, 0.78, 0.58]}>
        <boxGeometry args={[0.92, 0.95, 0.06]} />
        <meshStandardMaterial color="#21120E" />
      </mesh>

      <OrnamentalArch
        position={[0, 1.38, 0.7]}
        width={1.8}
      />

      {/* Entrance pillars */}
      {[-1.1, 1.1].map((x) => (
        <DecorativePillar
          key={x}
          position={[x, 0.85, 0.65]}
          height={1.3}
        />
      ))}

      {/* Colourful temple tiers */}
      {levels.map((level, index) => {
        const y = 1.15 + index * 0.88;

        return (
          <group key={index}>
            <mesh position={[0, y, 0]}>
              <boxGeometry
                args={[level.width, level.height, 1.15]}
              />
              <meshStandardMaterial
                color={level.color}
                roughness={0.8}
              />
            </mesh>

            {/* Golden roof border */}
            <mesh position={[0, y + level.height / 2, 0]}>
              <boxGeometry
                args={[level.width + 0.25, 0.14, 1.35]}
              />
              <meshStandardMaterial color="#F2D58F" />
            </mesh>

            {/* Sculptures and pillars */}
            {Array.from({ length: level.count }).map((_, i) => {
              const x =
                -level.width / 2 +
                ((i + 0.5) * level.width) / level.count;

              return (
                <group key={i}>
                  <DecorativePillar
                    position={[x, y, 0.66]}
                    height={level.height * 0.82}
                  />

                  <DeitySculpture
                    position={[x, y, 0.8]}
                    variant={(i + index) % 5}
                  />
                </group>
              );
            })}

            <OrnamentalArch
              position={[
                0,
                y + level.height / 2 + 0.14,
                0.68,
              ]}
              width={level.width * 0.75}
            />
          </group>
        );
      })}

      {/* Top crown */}
      <mesh position={[0, 6.5, 0]}>
        <boxGeometry args={[1.55, 0.2, 1.25]} />
        <meshStandardMaterial color="#EED18A" />
      </mesh>

      {/* Golden finial */}
      <mesh position={[0, 7, 0]}>
        <coneGeometry args={[0.35, 0.9, 12]} />
        <meshStandardMaterial
          color="#F6CA62"
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// ========================================
// GOLDEN TEMPLE LIGHTS
// ========================================

function TempleLights() {
  return (
    <group>
      {Array.from({ length: 24 }).map((_, i) => {
        const x = ((i % 6) - 2.5) * 1.7;
        const y = 2 + Math.floor(i / 6) * 1.2;

        return (
          <mesh key={i} position={[x, y, -1]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial
              color="#FFD77D"
              emissive="#F0AC43"
              emissiveIntensity={0.7}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// ========================================
// TRADITIONAL BRASS KUTHU VILAKKU
// ========================================

function KuthuVilakku({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Lamp base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.42, 0.12, 32]} />
        <meshStandardMaterial
          color="#C58A32"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Stem */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.07, 0.14, 1, 20]} />
        <meshStandardMaterial
          color="#D6A13E"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Lamp bowl */}
      <mesh position={[0, 1.08, 0]}>
        <cylinderGeometry args={[0.38, 0.12, 0.16, 32]} />
        <meshStandardMaterial
          color="#E8B94F"
          metalness={0.85}
        />
      </mesh>

      {/* Flame */}
      <mesh position={[0, 1.3, 0]}>
        <coneGeometry args={[0.11, 0.38, 16]} />
        <meshStandardMaterial
          color="#FFB52E"
          emissive="#FF7600"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight
        position={[0, 1.4, 0.2]}
        color="#FFAA42"
        intensity={1.5}
        distance={3}
      />
    </group>
  );
}

// ========================================
// WEDDING DECORATIONS
// ========================================

function WeddingDecorations() {
  return (
    <group>
      <KuthuVilakku position={[-4.1, -3.1, 1]} />
      <KuthuVilakku position={[4.1, -3.1, 1]} />

      {Array.from({ length: 30 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 2.4) * 6,
            Math.cos(i * 1.7) * 4,
            -1,
          ]}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial
            color="#FFD98B"
            emissive="#FFB52E"
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

// ========================================
// ANIMATED FLOWER PETALS
// ========================================

function FlowerPetals() {
  const petals = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!petals.current) return;

    petals.current.children.forEach((petal, i) => {
      petal.position.y -= delta * (0.45 + (i % 5) * 0.12);

      petal.rotation.x += delta * 0.8;
      petal.rotation.z += delta * 0.6;

      petal.position.x +=
        Math.sin(state.clock.elapsedTime + i) * delta * 0.15;

      if (petal.position.y < -5) {
        petal.position.y = 6;
        petal.position.x = Math.sin(i * 12.5) * 6;
      }
    });
  });

  return (
    <group ref={petals}>
      {Array.from({ length: 45 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 12.5) * 6,
            (i % 12) * 0.9 - 3,
            2 + (i % 3) * 0.2,
          ]}
          scale={[1.3, 0.55, 0.18]}
        >
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#F3A0B4" : "#FFF0D8"}
            roughness={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

// ========================================
// MAIN TEMPLE SCENE
// ========================================

export default function TempleScene() {
  return (
    <div
      style={{
        width: "100%",
        height: "480px",
        maxWidth: "100%",
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{
          position: [0, 2.1, 14],
          fov: 38,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
        dpr={[1, 1.5]}
        style={{
          background: "transparent",
        }}
      >
        {/* Lighting */}
        <ambientLight intensity={1.6} />

        <directionalLight
          position={[5, 9, 8]}
          intensity={2.5}
          color="#FFF0D0"
        />

        <pointLight
          position={[-4, 4, 4]}
          intensity={2}
          color="#FFB45C"
        />

        <pointLight
          position={[4, 3, -2]}
          intensity={1.4}
          color="#75D8CA"
        />

        {/* Temple */}
        <Gopuram />

        {/* Decorations */}
        <TempleLights />
        <WeddingDecorations />

        {/* Animated flowers */}
        <FlowerPetals />

        {/* Camera controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 3.5}
          maxPolarAngle={Math.PI / 2}
          target={[0, 1, 0]}
        />
      </Canvas>
    </div>
  );
}
