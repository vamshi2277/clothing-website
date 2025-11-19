import React from 'react'
import "../Styles/Home.css"
import Carousel from "./Craousel"
 
const Home = () => {

  
  return (
    <>
 <div className='banner'>
      <img src='../Images/banner.webp'></img>
    </div>
    <div>
      <Carousel/>
    </div>
    </>
   
  )
}

export default Home