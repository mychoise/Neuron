"use client";

import React, { useRef, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ImageDisplay from '../components/ImageDisplay'
import Cursor from '../components/Cursor'
import Features from '../components/Features'
import MoreInfo from '../components/MoreInfo'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import { FAQPage } from '../components/FAQPage'
import Fotter from '../components/Fotter'

const Home = () => {

  const homeRef = useRef(null)
  const featuresRef = useRef(null)
  const pricingRef = useRef(null)
  const faqRef = useRef(null)

    const [nav,setnav] = useState("home")

  return (
    <div className='overflow-x-hidden'>
      
<Navbar
nav={nav}
  scrollToHome={() => {
    setnav("home")
    homeRef.current.scrollIntoView({ behavior: "smooth" })
  }}

  scrollToFeatures={() => {
    setnav("features")
    featuresRef.current.scrollIntoView({ behavior: "smooth" })
  }}

  scrollToPricing={() => {
    setnav("pricing")
    pricingRef.current.scrollIntoView({ behavior: "smooth" })
  }}

  scrollToFAQ={() => {
    setnav("faq")
    faqRef.current.scrollIntoView({ behavior: "smooth" })
  }}
/>


      <div ref={homeRef}>
        <Hero/>
      </div>

      <ImageDisplay/>
      <Cursor/>

      <div ref={featuresRef}>
        <Features/>
      </div>

      <MoreInfo/>
      <Testimonials/>

      <div ref={pricingRef}>
        <Pricing/>
      </div>

      <div ref={faqRef}>
        <FAQPage/>
      </div>

      <Fotter/>
    </div>

  )
}

export default Home
