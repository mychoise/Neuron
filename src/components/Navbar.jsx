import React, { useState } from 'react';

const HamburgerIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 18L18 6M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Navbar = ({ scrollToHome, scrollToFeatures, scrollToPricing, scrollToFAQ, nav }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navItems = [
    { name: 'Home', action: scrollToHome, id: 'home' },
    { name: 'Features', action: scrollToFeatures, id: 'features' },
    { name: 'Pricing', action: scrollToPricing, id: 'pricing' },
    { name: 'FAQs', action: scrollToFAQ, id: 'faq' },
  ];

  const LinkItem = ({ name, action, id }) => (
    <li 
      onClick={() => { action(); setIsOpen(false); }}
      className={`transition-all cursor-pointer hover:text-black ${nav === id ? 'text-black' : 'text-gray-500'}`}
    >
      {name}
    </li>
  );

  return (
    <nav className='fixed backdrop-blur-3xl z-50 w-full flex flex-col items-center lg:h-[70px]'>
      {/* Header Row */}
      <div className='flex justify-between items-center w-full max-w-7xl px-4 h-[60px]'>
        {/* Logo & Desktop Links */}
        <div className='flex items-center gap-6 sm:gap-10'>
          <img className='w-10 h-10 sm:w-14 sm:h-14 object-cover' src='/logo.png' alt='Logo' />
          <ul className='hidden lg:flex gap-6 sm:gap-10 font-[font1] text-sm text-gray-500'>
            {navItems.map(item => <LinkItem key={item.id} {...item} />)}
          </ul>
        </div>

        {/* CTA Buttons & Mobile Toggle */}
        <div className='flex items-center gap-2'>
          {/* Desktop CTA */}
          <div className='hidden lg:flex gap-2'>
    <button className='hover:bg-[#E7E7E7] duration-200 cursor-pointer transition-all outline-[#d8d5d5] outline-[0.5px] text-[14px] pl-3 pr-3 mr-3 pt-2 pb-2 rounded-3xl font-[font1]'>

          Get Full access

        </button>

        <button className='duration-200 hover:bg-[#333333] transition-all cursor-pointer pl-4 pr-4 pt-2 pb-2 rounded-3xl bg-[#121212] text-white text-[14px] font-[font1]'>

          Get it now

        </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={toggleMenu} className='lg:hidden p-2'>
            {isOpen ? <CloseIcon className='w-6 h-6' /> : <HamburgerIcon className='w-6 h-6' />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div className={`lg:hidden w-full bg-white border-t border-gray-100 shadow-lg overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}>
        <ul className='flex flex-col space-y-4 px-6 font-[font1] text-base'>
          {navItems.map(item => <LinkItem key={item.id} {...item} />)}
        </ul>

        {/* Mobile CTA Buttons */}
        <div className='flex flex-col px-6 mt-4 gap-2'>
          <button className='w-full font-[font1] hover:bg-gray-200 transition-all rounded-3xl text-sm px-3 py-2'>Get Full access</button>
          <button className='w-full font-[font1] bg-black text-white rounded-3xl text-sm px-4 py-2 hover:bg-gray-800 transition-all'>Get it now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
