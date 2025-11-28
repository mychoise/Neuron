import React from "react";

const Footer = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex w-[80vw] rounded-4xl   flex-col items-center justify-center rounded-[50px]  max-w-[900px] px-6 py-10 sm:py-16 bg-[#F6F6F6]">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-[font3] text-center mb-4">
          Subscribe future updates
        </h1>
        <p className="text-[#6F6F6F] text-center font-[font1] text-sm sm:text-base mb-8">
          Enjoy a peace of mind with everything organized in one place.
          <br />
          Find what you need, when you need it.
        </p>

        {/* Form */}
        <form className="w-full flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="text"
            placeholder="Enter email address"
            className="w-full sm:w-[300px] px-4 h-12 rounded-full border border-gray-300 text-[#8B8B8B] font-[font1] focus:outline-none focus:ring-0 focus:border-gray-500"
          />
          <button className="w-full sm:w-auto bg-black text-white font-[font1] rounded-full py-3 px-6 text-[14px] hover:bg-gray-800 transition-all">
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default Footer;
