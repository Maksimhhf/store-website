import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useProgress } from "@react-three/drei";
import Loader from "./Loader/Loader";
import Footer from "./Footer/Footer";
import HomeLayout from "./layout/HomeLayout";
import Page_2 from "./Page 2/Page_2";
import Page_3 from "./Page 3/Page_3";
import Page_4 from "./Page 4/Page_4";
import Page_5 from "./Page 5/Page_5";

function App() {
  const { loaded } = useProgress();
  const siteRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (loaded) {
      const tl = gsap.timeline({
        delay: 0.3,
        onComplete: () => {
          if (overlayRef.current) overlayRef.current.style.display = "none";
        },
      });

      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 1.5,
        ease: "power2.inOut",
      });

      tl.fromTo(
        siteRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1.0"
      );
    }
  }, [loaded]);

  return (
    <div div  className="page_app">
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          background: "#000000",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999,
        }}
      >
        <Loader />
      </div>

      <div ref={siteRef} style={{ opacity: 0 }}>
        <HomeLayout />
        <div>
          <Page_2/>
          <Page_3 />
          <Page_4 />
          <Page_5 />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
