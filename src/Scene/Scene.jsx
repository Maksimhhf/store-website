import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import Nike from "../Nike/Nike";
import gsap from "gsap";

const Scene = ({ rotationTarget }) => {
  const nikeRef = useRef(null);
  const initialY = 4.6;
  const startY = initialY + Math.PI / 2;

  useEffect(() => {
    if (nikeRef.current) {
      gsap.fromTo(
        nikeRef.current.rotation,
        { y: startY },
        { y: initialY, duration: 1.5, ease: "power2.out" }
      );
    }
  }, []);

  useFrame(() => {
    if (!nikeRef.current) return;
    nikeRef.current.rotation.y +=
      (initialY + rotationTarget - nikeRef.current.rotation.y) * 0.05;
  });

  return (
    <>
      <PerspectiveCamera fov={60} near={0.1} far={2000} makeDefault position={[-3.77, 2, 10]} />
      <Environment preset="city" />
      <Nike
        ref={nikeRef}
        rotation={[0.2, initialY, 0]}
        position={[0.3, 2, 0]}
        scale={[1.75, 1.35, 1.05]}
      />
    </>
  );
};

export default Scene;

// TODO: Для видео
{/* <PerspectiveCamera fov={60} near={0.1} far={2000} makeDefault position={[-2.57, 2, 10]} />*/}