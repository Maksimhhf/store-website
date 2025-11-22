import React, { useRef, useEffect } from "react";
import Btn_page_3 from "../Btn_page_3/Btn_page_3";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)


const Page_3 = () => {
  const leftRef=useRef(null)
  const rightRef=useRef(null)
  

  useEffect(()=> {
    gsap.fromTo(leftRef.current, {
      x: -30,
      opacity: 0,
    },
    {
      x: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: leftRef.current,
        start: 'top 50%',
        toggleActions: 'play none none none'
      }
    }
  );
  
  gsap.fromTo(rightRef.current, {
      x: 30,
      opacity: 0,
    },
    {
      x: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: rightRef.current,
        start: 'top 50%',
        toggleActions: 'play none none none'
      }
    }
  );
  })
  
  return (
    <div>
      <div className="page_3 flex">
        <div ref={leftRef} className="left">
          <div className="text-big-page3">
            <h1>Journey Run</h1>
          </div>
          <div className="text-small-page3">
            <p>
              Take your running to the next level with the Nike Journey
              Run—lightweight, comfortable, and built for movement. This shoe
              combines modern design with innovative technology to help you feel
              confident on every run.The breathable mesh upper secures your foot
              and provides excellent ventilation, even during intense runs. A
              soft inner lining ensures comfortable running from the very first
              step.The springy foam midsole with a unique groove is designed for
              soft cushioning and energy return with every step. This reduces
              stress on joints and makes running easier and more dynamic.The
              Nike Journey Run is perfect for both morning jogs in the park and
              long workouts. Its versatility allows it to be used not only for
              sports but also for everyday activities.
            </p>
          </div>
          <Btn_page_3 />
        </div>
        <div ref={rightRef} className="right_page_3">
          <div className="photo_up flex">
            <img className="ph_1" src="/photo_1.svg" alt="" />
            <img className="ph_2" src="/photo_2.svg" alt="" />
          </div>
          <div className="photo_bottom">
            <img src="/photo_3.svg" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page_3;
