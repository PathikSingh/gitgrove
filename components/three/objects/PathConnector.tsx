"use client";

export function PathConnector() {
  return (
    <mesh position={[0, 0.02, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[16, 160, 1, 1]} />
      <meshStandardMaterial color="#6b5035" roughness={1} />
    </mesh>
  );
}
