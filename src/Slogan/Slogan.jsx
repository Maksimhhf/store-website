import { useEffect, useRef } from "react";
import gsap from "gsap";



const Slogan = () => {
    const sloganRef=useRef(null)

    useEffect(()=> {
        gsap.fromTo(sloganRef.current, {
            y: -100,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out'
        }
    );
    }, [])

    return (
        <div ref={sloganRef} className='slogan-left'>
            <div className='nike-logo'>
                <img src="/nike-logo.svg
                " alt="Nike" />
            </div>
            <div className='text-big'>
                <p>
                    Just Do It
                </p>
            </div>
        </div>
    )
}

export default Slogan
