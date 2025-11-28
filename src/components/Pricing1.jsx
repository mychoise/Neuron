import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Pricing1() {
  const boxRef = useRef();

  useGSAP(() => {
    gsap.fromTo(
      boxRef.current,
      { opacity: 0 },
      {
        y: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        stagger: { amount: 2, from: "center" },
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top 80%",
          end: "top 60%",
          scrub: 1.5,
          markers: false,
        },
      }
    );
  });

  const plans = [
    {
      name: "Basic",
      price: 24,
      description: "One-time payment",
      features: ["Second Brain template", "Tutorials and examples", "30-day money-back guarantee"],
      isDark: false,
    },
    {
      name: "Advanced",
      price: 99,
      description: "One-time payment",
      features: [
        "Second Brain template",
        "Tutorials and examples",
        "30-day money-back guarantee",
        "Exclusive community access",
        "Access to future updates",
      ],
      isDark: true,
    },
  ];

  return (
    <section className="py-10 sm:py-20 px-4">
      <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-8 mx-auto w-full max-w-[1200px]">
        <div
          ref={boxRef}
          className="flex flex-col sm:flex-row gap-8 w-full justify-center items-stretch"
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex-1 min-w-[250px] sm:min-w-[300px] rounded-3xl p-6 sm:p-8 flex flex-col ${
                plan.isDark ? "bg-black text-white" : "bg-white text-black border border-gray-200"
              }`}
            >
              <h3 className="text-lg font-[font1] font-medium mb-4 sm:mb-6">{plan.name}</h3>
              <div className="mb-2">
                <span className="text-4xl sm:text-5xl font-[font1] font-bold">${plan.price}</span>
              </div>
              <p className="text-sm sm:text-[15px] mt-2 font-[font1] text-gray-500 mb-6">{plan.description}</p>
              <div className="border-b border-gray-300 mb-6"></div>
              <ul className="space-y-4 mb-8 grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg className="w-5 h-5 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className={`${plan.isDark ? "text-white" : "text-[#8B8B8B]"} font-[font2] text-sm`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full cursor-pointer py-3 px-6 rounded-full font-medium transition-all ${
                  plan.isDark
                    ? "bg-white font-[font2] text-black hover:bg-gray-100"
                    : "bg-black text-white font-[font2] hover:bg-gray-800"
                }`}
              >
                Get it now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
