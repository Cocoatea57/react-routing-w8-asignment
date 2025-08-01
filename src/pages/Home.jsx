import {useState,React} from 'react'
import iphoneSamsung from '../assets/iphoneSamsung.avif'
import iphone6 from '../assets/iphone6.avif'
import promaxlady from '../assets/15promaxlady.webp'
import camon40 from '../assets/camon40.avif'
import iphonexs from '../assets/iphonexs.avif'
import iphonexr from '../assets/iphonexr.avif'
import iphone16proM from '../assets/iphone16proM.avif'
import iphone16 from '../assets/iphone16.avif'
import motorolla from '../assets/morolla.avif'
import moto from '../assets/moto.avif'
import motorolarazr from '../assets/motorolarazr.avif'
import s23u from '../assets/s23u.avif'
import s23Ultra from '../assets/s23Ultra.avif'
import s24 from '../assets/s24.avif'
import s24plus from '../assets/s24+.avif'
import spark20 from '../assets/spark20.avif'
import spark10 from '../assets/spark10.avif'
import tecnocamon from '../assets/tecnocamon.avif'
import flip6 from '../assets/flip6.avif'
import iphonetypes from '../assets/iphonetypes.avif'
import motorolae50 from '../assets/motorolae50.png'
import motorolae40 from '../assets/motorolae40.jpg'
import camon40plus from '../assets/camon40plus.webp'
import foinepic from '../assets/foinepic.jpg'
import { Link } from 'react-router-dom'




function Home() {
  // This component renders the home page with images and text
  // The images are imported from the assets folder and displayed with alt text
  const[backgroundImage, setBackgroundImage] = useState(iphoneSamsung);
  const[activeCategory, setActiveCategory] = useState('iphone');

  const categoryImages = {
    iphone: [ iphone6, iphonexs, iphonexr, iphone16proM, iphone16],
    motorolla: [motorolla, moto, motorolarazr, motorolae50, motorolae40],
    samsung: [flip6,s23u, s23Ultra, s24, s24plus],
    tecno: [spark20,camon40, spark10, tecnocamon,camon40plus],
  };

  return (
    <div className="home-container">
      <h1 className="text-3xl font-bold mb-4 text-center">Welcome to Our Mobile Store</h1>
      <div className=' text-center shadow-lg  '>
        <img src={foinepic} alt="lady holding iphone"  className='w-full h-[300px]' />
      </div>
      
      <div className="category-buttons mt-4 text-center">
        {Object.keys(categoryImages).map(category => (
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setBackgroundImage(categoryImages[category][0]);
            }}
            className={`px-4 py-2 m-2 rounded ${activeCategory === category ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
      <div className="image-gallery grid grid-cols-5 justify-around place-items-center item-center gap-4 ">
        {categoryImages[activeCategory].map((image, index) => (
          <img key={index} src={image} alt={`Mobile ${index + 1}`} className="w-[90%] h-[200px] rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
          ))}
          <Link to='/products' className='text-blue-300'>View More....</Link>
      </div>


    </div>
  )
}

export default Home