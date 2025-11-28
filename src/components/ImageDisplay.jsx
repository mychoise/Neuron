import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ImageDisplay = () => {
  const boxRef = useRef();

  useGSAP(() => {
    gsap.fromTo(
      boxRef.current,
      {
        rotateX: 90,
        y: 80,
        scale: 0.1,
      },
      {
        rotateX: 0,
        y: 0,
        scale: 1.2,
        opacity: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: boxRef.current,
          start: 'top 170%',
          end: 'top top',
          scrub: 1.5,
        },
      }
    );
  });

  return (
    <div
      className="
        w-screen flex items-center justify-center overflow-hidden
        h-[120vh] sm:h-[140vh] md:h-[160vh]
        px-4 sm:px-10 md:px-20 lg:px-60
      "
    >
      <div
        ref={boxRef}
        className="
        -mt-[80vh]
         sm:mt-0
          w-[70vw] h-[30vh] sm:h-screen md:h-[130vh]
          border-4 rounded-2xl overflow-hidden z-10
        "
      >
        <img
          className="w-full h-full object-cover object-top"
          src="/hero.avif"
          alt="Hero"
        />
      </div>
    </div>
  );
};

export default ImageDisplay;