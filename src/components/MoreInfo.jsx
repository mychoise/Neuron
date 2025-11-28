import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);
const MoreInfo = () => {
  const boxRef = useRef();
useGSAP(() => {
  gsap.fromTo(
    boxRef.current.children, // target multiple elements
    {
      y: 50,
      scale:0.3,
      opacity: 0,
    },
    {
      y: 0,
      rotateZ: 0,
      scale:1,
      opacity: 1,
      stagger: {
        amount: 2,
        from: "center",
      },
      scrollTrigger: {
        trigger: boxRef.current,
        start: "top 70%",
        end: "top 60%",
        scrub: 1.5,
        markers: false,
      },
    }
  );
});



  const MoreInfoData = [
    {
      title: "Manage your Projects and Tasks",
      description:
        "Easily manage and track your projects and tasks all in one place.",
      image: "/image1.avif",
    },
    {
      title: "Organize your life",
      description: "You have the power to create your own system.",
      image: "/image2.avif",
    },
    {
      title: "PARA Method",
      description: "PARA stands for Projects, Areas, Resources, and Archives.",
      image: "/image3.avif",
    },
  ];

  return (
    <div className="  flex flex-col mt-50 w-screen">
      <div className="w-full flex gap-7 flex-col items-center justify-center">
        <h1 className="text-[6vw] md:text-[56px] text-center md:leading-14 leading-[9vw] font-[font2]">
          Build your Second Brain
        </h1>
        <p className="  font-[font1] text-center sm:mt-3 text-[16px] mt-1 text-[#8B8B8B]">
          Take control of your life by capturing and organizing all your
          projects,
          <br />
          tasks, notes, goals, finances, resources, events, contacts, and habits
          in one
          <br />
          streamlined system.
        </p>
      </div>
      <div ref={boxRef} className=" pl-10 sm:pl-15 md:flex-row gap-2 flex flex-col">
        {MoreInfoData.map((data, idx) => (
          <div key={idx}>
            <div className=" md:w-[28vw] mt-20 w-[80vw] rounded-3xl overflow-hidden ">
              <img className="bg-[#F6F6F6]" src={data.image} />
            </div>
            <h1 className="text-2xl font-[font2] mt-6">{data.title}</h1>
            <p className=" w-[400px] text-[17px] text-[#8B8B8B] font-[font1] mt-6">
              {data.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoreInfo;
