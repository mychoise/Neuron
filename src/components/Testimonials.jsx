import React from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "Neuron OS transformed how our team manages projects. Everything in one place means no more switching between apps and losing context.",
    author: "Sarah Chen",
    role: "Product Manager",
    company: "TechFlow Studios",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    quote:
      "I've tried every productivity tool out there. Neuron OS is the first system that actually reduced my cognitive load instead of adding to it.",
    author: "Marcus Johnson",
    role: "Founder & CEO",
    company: "StartupHub",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    quote:
      "The unified dashboard saved us 15 hours per week on project coordination. Our team's velocity increased immediately after switching.",
    author: "Elena Rodriguez",
    role: "Engineering Lead",
    company: "DataViz Inc",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
];

function TestimonialCard({ testimonial }) {
  const { quote, author, role, company, rating, image } = testimonial;

  return (
    <div className="shrink-0 w-80 md:w-96 flex flex-col gap-4 bg-[#F6F6F6] border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="shrink-0">
        <img
          src={image || "/placeholder.svg"}
          alt={author}
          className="w-16 h-16 rounded-full object-cover"
        />
      </div>

      <div className="flex  gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < rating ? "text-yellow-400 text-lg" : "text-gray-300 text-lg"}
          >
            ★
          </span>
        ))}
      </div>

      <blockquote className="mb-2">
        <p className="text-gray-700 font-[font1] text-sm">{`"${quote}"`}</p>
      </blockquote>

      <div>
        <p className=" font-[font1] text-gray-900 text-sm">{author}</p>
        <p className="text-xs font-[font2] text-gray-600">{role}</p>
        <p className="text-xs font-[font2] text-gray-600 font-medium">{company}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="overflow-x-auto py-6 mt-30">
      <div className="flex flex-col gap-6 px-4">
        <h1 className="text-center text-[10vw] md:text-[56px] md:leading-14 leading-[9vw] font-[font2]">Trusted by teams worldwide</h1>
        <p className="text-center text-[17px] font-[font1] text-[#8B8B8B]">See how Neuron OS helps teams centralize their <br/> work and achieve more, together</p>
        <div className="flex  flex-wrap items-center justify-center md:items-center md:justify-center flex-row gap-9">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} />
        ))}
        </div>
      </div>
    </div>
  );
}
