import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const Page_5 = () => {
    const leftPageRef=useRef(null)
    const rightPageRef=useRef(null)

    useEffect(() => {
    const leftFooter = leftPageRef.current;
    const rightFooter = rightPageRef.current;

    gsap.fromTo(
      leftFooter,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: leftFooter,
          start: "top bottom", // триггер срабатывает, даже если футер виден
          toggleActions: "play none none none",
        },
      }
    );

    gsap.fromTo(
      rightFooter,
      { x: 30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: rightFooter,
          start: "top bottom",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

    return (
        <div>
            <div className='page_5'>
                <div ref={leftPageRef} className='left_page_5'>
                    <div className='text_big_page_5'>
                        <h1>Nike</h1>
                    </div>
                    <div className='text_small_page_5'>
                        <p>
                            Sport, style and<br/>innovation since<br/>1964.
                        </p>
                    </div>
                </div>
                <div ref={rightPageRef} className='right_page_5'>
                    <div>
                        <div className='big_text-page_5'>
                            <p>
                                Shop
                            </p>
                        </div>
                        <div className='big_small-page_5'>
                            <ul>
                                <li>
                                    <a href="#">
                                        Men's Shose    
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Women's Shose    
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        New Arrivals    
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Best Sellers    
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Sale  
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className='big_text-page_5'>
                            <p>
                                Help
                            </p>
                        </div>
                        <div className='big_small-page_5'>
                            <ul>
                                <li>
                                    <a href="#">
                                        Order Status
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Shipping & Delivery
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Returns & Exchanges
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Size Guide
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className='big_text-page_5'>
                            <p>
                                About
                            </p>
                        </div>
                        <div className='big_small-page_5'>
                            <ul>
                                <li>
                                    <a href="#">
                                        Our Story
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Sustainability
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a href="#">
                                        Blog / Journal
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                </div>
            </div>
            <hr/>
            
        </div>
    )
}

export default Page_5
