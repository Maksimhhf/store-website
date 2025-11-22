import { useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef, useState, Suspense } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Btn_home from "../Btn_home/Btn_home";
import Scene from "../Scene/Scene";
import Loader from "../Loader/Loader";

useGLTF.preload("/nike_journey_run.glb");

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const mainRef = useRef(null);
  const sceneRef = useRef(null);
  const textUpRef = useRef(null);
  const bigTextRef = useRef(null);
  const [rotationTarget, setRotationTarget] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: "top top",
        endTrigger: ".page_2",
        end: "top top",
        scrub: 1.2,
      },
    });

    tl.to(sceneRef.current, {
      ease: "none",
      x: "-50vw",
      y: "100vh",
    });

    ScrollTrigger.create({
      trigger: ".page_2",
      start: "top bottom",
      end: "top top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        setRotationTarget(self.progress * Math.PI);
      },
    });

    gsap.fromTo(
      textUpRef.current,
      {
        y: -100,
        opacity: 0,
      },
      { y: 0, opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    gsap.fromTo(
      bigTextRef.current,
      {
        y: -100,
        opacity: 0,
      },
      { y: 0, opacity: 1, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  

  return (
    <div ref={mainRef} className="home">
      <div ref={textUpRef} className="header">
        <div className="navigation">
          <ul>
            <li>
              <a href="#">New</a>
            </li>
            <li>
              <a href="#">Man</a>
            </li>
            <li>
              <a href="#">Women</a>
            </li>
            <li>
              <a href="#">Kids</a>
            </li>
            <li>
              <a href="#">Jordan</a>
            </li>
            <li>
              <a href="#">Sale</a>
            </li>
          </ul>
        </div>
        <div className="searching">
          <div className="search">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="currentColor"
            >
              <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"></path>
            </svg>
          </div>
          <div className="menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="currentColor"
            >
              <path d="M3 4H21V6H3V4ZM9 11H21V13H9V11ZM3 18H21V20H3V18Z"></path>
            </svg>
          </div>
        </div>
      </div>
      <div ref={bigTextRef} className="text_home ">
        <div className="left_home">
          <div className="text-big-home">
            <h1>Nike Journey Run</h1>
          </div>
          <div className="text-small-home">
            <p>
              Discover new horizons with the Nike Journey Run—a running shoe
              <br />
              designed for comfort every mile. The lightweight, breathable mesh
              <br />
              upper keeps you fresh, while the cushioned midsole gently absorbs
              <br />
              shock and keeps you moving.
            </p>
          </div>
          <div className="price">
            <p>$1000</p>
          </div>
          <Btn_home className="absolute" />
        </div>

        <div ref={sceneRef} className="right_home ">
          <Canvas
            style={{
              width: "89vw",
              height: "100vh",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 1,
            }}
            camera={{ position: [0, 1, 10], fov: 50 }}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <Suspense fallback={null}>
              <Scene rotationTarget={rotationTarget} onLoad={() => setModelLoaded(true)} />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </div>
  );
};

export default Home;
