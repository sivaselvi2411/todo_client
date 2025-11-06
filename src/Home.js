import React, { useState } from 'react'
import './css/Home.css'
import food from './assets/foodimg1.jpg'
import food2 from './assets/foodimg2.webp'
const Home = () => {

  const [pic, setPic]=useState(food)

  function changePic(){
    setPic(food2)
  }
  function back(){
    setPic(food)
  }
  return (
    <div className='home'>
      <h2>Welcome foodies</h2>
      <div>
        <img src={pic} alt="foodimage" onMouseEnter={changePic} onMouseLeave={back} className='foodimg'/>
      </div>
    </div>
  )
}

export default Home