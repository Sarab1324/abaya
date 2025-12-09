import React from 'react'
import Hero from './Hero'
import CategorySlider from './CategorySlider'
import FabricSlider from './FabricSlider'
import WhatAreWe from './WhatAreWe'
import WhyChooseUs from './WhyChooseUs'
import SpecialOffers from './SpecialOffers'
import Testimonials from './Testimonials'
import RecommendedProducts from './RecommendedProducts'
import NewArrivals from './NewArrivals'
import Newsletter from './Newsletter'
import BottomSection from './BottomSection'

const Home = () => {
  return (
    <div>
        <Hero/>
        <CategorySlider/>
        <FabricSlider/>
        <WhatAreWe/>
        <WhyChooseUs/>
        <SpecialOffers/>
        <Testimonials/>
        <RecommendedProducts/>
        <NewArrivals/>
        <Newsletter/>
        <BottomSection/>
        
    </div>
  )
}

export default Home