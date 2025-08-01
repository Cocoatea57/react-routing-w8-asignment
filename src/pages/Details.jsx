import React from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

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


function Details() {  
    // Here you can fetch the details of the product using the id
    
    const phones = [
        {id:1, name: 'Samsung S23 Ultra', image: s23Ultra, price: '$1200', description: 'Latest Samsung model with advanced features.'},
        {id:2, name: 'Samsung S24', image: s24, price: '$1100' , description: 'Latest Samsung model with advanced features.'},
        {id:3, name: 'Samsung S24 Plus', image: s24plus, price: '$1150', description: 'Latest Samsung model with advanced features.'},
        {id:4, name: 'Tecno Spark 20', image: spark20, price: '$200', description: 'Latest Tecno model with limited features.'},
        {id:5, name: 'Tecno Camon 40', image: camon40, price: '$250', description: 'Latest Tecno model with advanced features.'},
        {id:6, name: 'Tecno Spark 10', image: spark10, price: '$180' , description: 'Latest Tecno model with advanced features.'},
        {id:7, name: 'Tecno Camon 40 Plus', image: camon40plus, price: '$300', description: 'Latest Tecno model with advanced features.'},
        {id:8, name: 'Motorola E50', image: motorolae50, price: '$150' , description: 'Latest Motorola model with top features.'},
        {id:9, name: 'Motorola E40', image: motorolae40, price: '$130', description: 'Latest Motorola model with top features.'},
        {id:10, name: 'Motorola Razr', image: motorolarazr, price: '$800', description: 'Latest Motorola model with advanced features.'},
        {id:11, name: 'Motorola Flip 6', image: flip6, price: '$750' , description: 'Latest Motorola model with advanced features.'},
        {id:12, name: 'iPhone 6', image: iphone6, price: '$300' , description: 'Latest iPhone model with limited features.'},
        {id:13, name: 'iPhone XS', image: iphonexs, price: '$400' , description: 'Latest iPhone model with cool features.'},
        {id:14, name: 'iPhone XR', image: iphonexr  , price: '$350' , description: 'Latest iPhone model with cool features.'},
        {id:15, name: 'iPhone 16 Pro Max', image: iphone16proM, price: '$1300' , description: 'Latest iPhone model with advanced features.'},
        {id:16, name: 'iPhone 16', image: iphone16, price: '$1200', description: 'Latest iPhone model with advanced features.'},
        {id:17, name: 'Motorolla', image: motorolla, price: '$600', description: 'Various Motorola models available.'},
        {id:18, name: 'Moto', image: moto, price: '$550' , description: 'Various Moto models available.'},
        {id:19, name: 'iPhone Types', image: iphonetypes, price: '$1000', description: 'Various iPhone models available.'}
      ]
      const { id } = useParams();

    const phone = phones.find(phone => phone.id === parseInt(id));

    if (!phone) {
        return <div>Product not found</div>;
    }
    const navigate = useNavigate();

    const handlebuyNow = () => {
        // Logic to handle buy now action, e.g., redirecting to a payment page
        alert(`You have chosen to buy ${phone.name} for ${phone.price}`);
        navigate('/checkout');
    }
  return (
    <div>
        <h1 className='text-center font-bold text-lg m-5'>{phone.name}</h1>
        <div className='flex justify-center items-center'>
            <img src={phone.image} alt={phone.name} className='w-1/3 h-[400px] rounded-lg shadow-xl' />
        </div>
        <p className='text-center text-xl mt-4'>Price: {phone.price}</p>
        <p className='text-center '>{phone.description}</p>
        <div className='text-center mt-4'>
            <button className='p-1 bg-red-300 text-center rounded-md cursor-pointer hover:bg-red-500'>Save💌</button>
            <button className='p-1 bg-blue-300 text-center ml-2 rounded-md  cursor-pointer hover:bg-blue-500'>Add to cart</button>
            <button onClick={handlebuyNow}
            className='p-1 bg-green-300 text-center ml-2 rounded-md cursor-pointer hover:bg-green-500'>Buy now</button>
        </div>
        
        <div className='text-center mt-4'>
            <Link to="/Products" className='bg-blue-500 text-white px-4 py-2 rounded hover:scale-115 transition-transform duration-300'>Back to Products</Link>
        </div>
    </div>
  )
}

export default Details