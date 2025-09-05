import React from 'react'
import './Home.css'
import Hero from '../hero/Hero'
import { ToastContainer } from 'react-toastify'
const Home = () => {
  return (
    <div>
        <Hero />
      <div className="main-container">
        <h2>Experience Flying with our Airline Partners</h2>
        <div className="home-images">
                <img src="https://platforms.makemytrip.com/contents/07e30964-bcda-4c81-873f-fbb283b1845f" alt="Air Asia" />
                <img src="https://platforms.makemytrip.com/contents/fb0b8518-346f-4c5d-b86e-bc520d8111cf" alt="cathay pacific" />
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default Home
