import React from 'react'

function Contact() {
  return (
    <div className='bg-gray-100 p-5 rounded shadow-md flex flex-col justify-center items-center'>
      <h1 className='text-center font-bold text-2xl mt-5'>Contact Us</h1>
      <div className='flex justify-center items-center gap-4 mt-5 shadow-lg p-4 rounded bg-white'>
      <div>
      <form action="">
        <p className='text-center mt-3'>We would love to hear from you! Please fill out the form below:</p>
        
        <div className='flex flex-col items-center mt-5'>
          <input type="text" placeholder='Enter your name' className='border border-blue-400 p-2 rounded w-full mb-4' />
          <input type="email" placeholder='Enter your email' className='border border-blue-400 p-2 rounded w-full mb-4' />
          <textarea placeholder='Enter your message' className='border border-blue-400 p-2 rounded w-full mb-4 h-32'></textarea>
          <p className='text-center mt-2'>Your feedback is important to us.</p>
          <button type="submit" className='bg-blue-500 text-white px-4 py-2 rounded'>Send Message</button>
        </div>
      </form>
      </div>
      <div>
        <h1 className='text-center mt-3'>For inquiries, please reach out to us at:</h1>
        <p className='text-center mt-2'>Email: frankowusuansah57@gmail.com</p>
        <p className='text-center mt-2'>Phone: +233 50000000</p>
        <p className='text-center mt-2'>Address: Cootea Mobile Store St, Kumasi, Ghana</p>
        <p className='text-center mt-2'>Follow us on social media for updates!</p>
        <div className='flex justify-center items-center mt-2'>
          <a href="https://www.facebook.com" className='text-blue-500 mx-2'>Facebook</a>
          <a href="https://www.twitter.com" className='text-blue-500 mx-2'>Twitter</a>
          <a href="https://www.instagram.com" className='text-blue-500 mx-2'>Instagram</a>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Contact