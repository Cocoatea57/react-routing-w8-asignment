import React from 'react'
import foinepic from '../assets/foinepic.jpg'

function About() {
  return (
    <div className=' p-5 rounded shadow-md flex flex-col justify-center items-center gap-2'>
        <h1>About Us</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic maiores culpa earum officia nisi porro accusamus quis, <br/>placeat ex, tempore ut enim quidem, <br /> perferendis dolore vitae itaque quod obcaecati corrupti?</p>
        <img src={foinepic} alt="About Us" className='w-1/2 h-[400px] rounded-lg shadow-lg' />
        <p className='text-center'>We are a leading mobile phone retailer, offering the latest models and accessories at competitive prices. Our mission is to provide exceptional customer service and a wide selection of products to meet the needs of our customers.</p>
        
    </div>
  )
}

export default About