import React, { useRef } from 'react'
import { Lightbulb, Zap ,Archive , Bookmark } from 'lucide-react'

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(useGSAP , ScrollTrigger);
const Features = () => {
useGSAP(() => {
    if (!boxRef.current) return;

    ScrollTrigger.matchMedia({
      // Small screens
      "(max-width: 767px)": () => {
        gsap.fromTo(
          boxRef.current,
          { scale: 0.1 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: boxRef.current,
              start: "top 120%",
              end: "top 110%",
              markers: false,
              scrub: 1,
            },
          }
        );
      },

      // Large screens
      "(min-width: 768px)": () => {
        gsap.fromTo(
          boxRef.current,
          { scale: 0.1 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: boxRef.current,
              start: "top 200%",
              end: "top 110%",
              markers: false,
              scrub: 1,
            },
          }
        );
      },
    });

    // Cleanup
    // return () => {
    //   ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    // };
  }, []);

const ArrangeData = [
  {
    "title": "PARA Method",
    "icon": Zap,
    "description": "Ground your organization in the robust framework of PARA, developed by leading productivity expert Tiago Forte."
  },
  {
    "title": "Advanced Project Management",
    "icon": Archive,
    "description": "Effortlessly track your projects, break them down into manageable steps, and access saved notes and resources quickly."
  },
  {
    "title": "Connect Your Knowledge",
    "icon": Bookmark,
    "description": "Easily connect related data, such as linking projects to helpful video resources."
  }
]

    const boxRef  = useRef()
  return (
    <div className='w-screen -mt-[65vh] sm:mt-50  '>
        <div className='   flex w-screen items-center justify-center flex-col'>
            <h1 className='text-[10vw] md:text-[56px] md:leading-14 leading-[9vw] text-center  font-[font2]'>Arrange all within one spot</h1>
            <p className=' font-[font1] text-center text-[18.5px] mt-3 text-[#8B8B8B]'>Take charge of your tasks, projects, finances, contacts, events, resources,<br/>
notes, habits, and goals in one seamless hub.
</p>
</div>
<div>
<div className=' sm:pl-20  pl-7 w-full'>
    <div className='overflow-hidden scroll-m-0 relative gap-9 w-[85vw] h-[80vh]  p-9 rounded-3xl mt-6 bg-[#F6F6F6]'>
        <div>
                   <Lightbulb className='text-black' size={24} color="black"/>
        <h1 className=' mt-4 font-[font3]'>Quick Capture</h1>
        <h1 className=' w-full  mt-4 font-[font1] w-[19vw] text-[#8B8B8B]
  '>Capture new ideas, tasks, and
<br/>bookmarks instantly.


</h1>
        </div>
 <div ref={boxRef} className=' sm:left-90 absolute sm:top-0 top-50 left-0 w-[90vw] bg-green-400  overflow-hidden border-10 rounded-2xl'>
    <img className='' src='/hero.avif'></img>
 </div>
    </div>
    
</div>
<div className=' md:flex-row flex-col sm:pl-20  pl-7 flex gap-6 w-screen mt-9 '>

    {ArrangeData.map((item,idx)=>(
    <div key={idx} className='flex gap-4 rounded-3xl flex-col sm:w-[80vw] p-10 w-[90vw] md:w-[27.4vw] bg-[#F6F6F6]'>
<item.icon/>
    <h1 className='font-[font3]'>{item.title}</h1>
    <h1 className='font-[font1] text-left'>{item.description}</h1>
</div>
    ))}

</div>
        </div>
    </div>
  )
}
export default Features