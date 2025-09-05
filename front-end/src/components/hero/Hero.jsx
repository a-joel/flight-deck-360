import React from 'react'
import './Hero.css'
import Navbar from '../navbar/Navbar'
const Hero = () => {
  return (
    <div>
      <Navbar />
     <section className="hero">
        <div className='navbar-div'></div>
  <div className='hero-content'>
        <h1>✈️ Book <span className="flight-txt">Flights</span> in 60 Seconds</h1>
  <p>Find the best deals on domestic & international flights. Fast, secure, and hassle-free.</p>
  <a href="" className="search-cta">Search Flights Now</a>
  </div>
</section>
    </div>
  )
}

export default Hero
