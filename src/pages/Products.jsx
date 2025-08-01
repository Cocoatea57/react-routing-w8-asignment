import {useState,React} from 'react'
import { Link, useParams } from 'react-router-dom'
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

function Products() {
  const[backgroundImage, setBackgroundImage] = useState(iphoneSamsung);
  const {id} = useParams();
  const phones = [
    {id:1, name: 'Samsung S23 Ultra', image: s23Ultra, price: '$1200'},
    {id:2, name: 'Samsung S24', image: s24, price: '$1100'},
  
    {id:4, name: 'Tecno Spark 20', image: spark20, price: '$200'},
    
    {id:6, name: 'Tecno Spark 10', image: spark10, price: '$180'},
    {id:8, name: 'Motorola E50', image: motorolae50, price: '$150'},
      {id:3, name: 'Samsung S24 Plus', image: s24plus, price: '$1150'},
    {id:9, name: 'Motorola E40', image: motorolae40, price: '$130'},
    {id:15, name: 'iPhone 16 Pro Max', image: iphone16proM, price: '$1300'},
    {id:10, name: 'Motorola Razr', image: motorolarazr, price: '$800'},
    {id:11, name: 'Motorola Flip 6', image: flip6, price: '$750'},
    {id:7, name: 'Tecno Camon 40 Plus', image: camon40plus, price: '$300'},
    {id:14, name: 'iPhone XR', image: iphonexr  , price: '$350'},
    {id:12, name: 'iPhone 6', image: iphone6, price: '$300'},
    {id:13, name: 'iPhone XS', image: iphonexs, price: '$400'},
     {id:17, name: 'Motorolla', image: motorolla, price: '$600'},
    
    {id:16, name: 'iPhone 16', image: iphone16, price: '$1200'},
   
    {id:18, name: 'Moto', image: moto, price: '$550'},
    {id:19, name: 'iPhone Types', image: iphonetypes, price: '$1000'},
    {id:5, name: 'Tecno Camon 40', image: camon40, price: '$250'},
  ]
  return (
    <div>
      <h1 className='text-center font-bold text-lg m-5'>Products in stock</h1>
      <marquee className='bg-blue-500 text-white p-2 mx-4 rounded-lg'>
        Check out our latest mobile phones and accessories!
      </marquee>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4'>
        {phones.map(phone => (
          <div key={phone.id} className='p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300'>
            <img src={phone.image} alt={phone.name} className='w-full h-48 object-cover mb-2 rounded-lg hover:scale-125 transition-transform duration-300' />
            <h2 className='text-lg font-semibold mb-2'>
              <Link to={`/products/${phone.id}`} className='text-blue-600 hover:underline'>
                {phone.name}
              </Link></h2>
            <p className='text-gray-700 mb-2'>{phone.price}</p>
            <button className='bg-blue-500 p-2 rounded-lg shadow-lg hover:bg-green-400'><Link to={`/products/${phone.id}`} className='text-white'>
            Buy me
            </Link></button>
          </div>))}
      </div>
            
    </div>
  )
}

export default Products