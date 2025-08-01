import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import About from './pages/About'
import Details from './pages/Details'
import Footer from './components/Footer'
import Checkout from './pages/Checkout'
function App() {
  

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="Products" element={<Products/>}/>
        <Route path='Contact'  element={<Contact/>}/>
        <Route path='About' element={<About/>}>About Us</Route>
        <Route path='Products/:id' element={<Details/>}/>
        <Route path='/Details:id' element={<Checkout/>}/>
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
