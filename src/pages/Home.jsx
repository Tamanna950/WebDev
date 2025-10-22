import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
// import './App.css'

import Category from '../components/Category'
import Product from '../components/Product'
import AboutUs from '../components/AboutUs'
import Footer from '../components/Footer'


function Home() {
  const [count, setCount] = useState(0)

  // In App.jsx
const [searchQuery, setSearchQuery] = useState("");


  return (
    <>
    
    <Navbar />
    <Hero />
    <Category />
    <Product />
    <AboutUs />
    <Footer />
     

    </>
  )
}

export default Home



