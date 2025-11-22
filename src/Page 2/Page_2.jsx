import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import Btn_page_2 from '../Btn_page_2/Btn_page_2'
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

const Page_2 = () => {
    const textLeftRef=useRef(null)

    useEffect(()=>{
        gsap.fromTo(textLeftRef.current, {
            x: -100,
            opacity: 0,
        },
        {
            x: 0,
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: textLeftRef.current,
                start: 'top 40%',
                toggleActions: 'play none none none'
            }
        }
    )
    })
    

    return (
        <div className="page_2">
            <div className='page-2'>
                <div ref={textLeftRef} className='right'>
                    <div>
                        <div className='text-big-page2'>
                            <h1>
                                Lightness and speed<br/> in every step
                            </h1>
                        </div>
                        <div className='text-small-page2'>
                            <p>
                                Lightweight and versatile sneakers designed for everyday movement. A<br/>breathable mesh upper provides comfort and ventilation, while a cushioned<br/>midsole with an innovative groove ensures a soft and springy stride. With an<br/> anatomical shape and secure fit, the Nike Journey Run is perfect for both training<br/>and city walks.<br/>
                            </p>
                        </div>
                        <div className='text-paragraph-page2'>
                            <ul>
                                <li>
                                    Breathable textile upper for maximum comfort.
                                </li>
                                <li>
                                    Lightweight and resilient foam for soft cushioning.
                                </li>
                                <li>
                                    Ergonomic design reduces stress on the foot.
                                </li>
                                <li>
                                    Versatile style – the perfect balance between sports and everyday wear.
                                </li>
                                <li>
                                    The Nike Journey Run is your perfect everyday companion.
                                </li>
                            </ul>
                        </div>
                    </div>
                    <Btn_page_2/>
                </div>
            </div>
        </div>
    )
}

export default Page_2
