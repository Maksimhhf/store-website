import React, { forwardRef } from "react";
import { useGLTF } from "@react-three/drei";

useGLTF.preload("/nike_journey_run.glb");

const Nike = forwardRef((props, ref) => {
  const { scene } = useGLTF("/nike_journey_run.glb");

  scene.traverse((child) => {
    if (child.isMesh) {
      child.material.transparent = false;
      child.material.depthWrite = true;
    }
  });

  return <primitive ref={ref} object={scene} {...props} />;
});

export default Nike;
