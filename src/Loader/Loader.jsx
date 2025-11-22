import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();
  const [isVisible, setIsVisible] = useState(true);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (progress >= 100 && wrapperRef.current) {
      const tl = gsap.timeline({
        delay: 0.3,
        onComplete: () => setIsVisible(false),
      });

      tl.to(wrapperRef.current, {
        opacity: 0,
        scale: 0.9,
        duration: 1.5,
        ease: "power2.inOut",
      });
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
     <div
      ref={wrapperRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        padding: "20px",
        zIndex: 9999,
      }}
    >
      <img
        src="/nike-logo.svg"
        alt="Nike logo"
        style={{
          width: 100,
          height: "auto",
          marginBottom: "20px",
          filter: "invert(1)",
        }}
      />
      <div
        style={{
          width: "200px",
          height: "6px",
          background: "rgba(255,255,255,0.2)",
          borderRadius: "6px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "white",
            transition: "width 0.3s ease-out",
          }}
        />
      </div>
      <p style={{ fontSize: "1.5rem", marginTop: "20px", color: "white" }}>
        Loading... {progress.toFixed(0)}%
      </p>
    </div>
  );
};

export default Loader;