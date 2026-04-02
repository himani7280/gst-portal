import React from 'react'
import Navbar from './components/Navbar'
import "./App.css";
import Home from './components/Home';
import Services from './components/Services';
import OurServices from './components/OurServices';
import AboutUs from './components/AboutUs';
import Features from './components/Features';
import Blogs from './components/Blogs';
import Pricing from './components/Pricing';
import Quote from './components/Quote';
import Testmonials from './components/Testmonials';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Chatboat from './components/Chatboat';
import Client from './components/Client';
const App = () => {
  return (
    <div className='container-fluid position-relative p-0'>
      <Navbar/>
      <Home/>
      <Services/>
      <OurServices/>
      <AboutUs/>
      <Features/>
      <Blogs/>
      <Pricing/>
      <Quote/>
      <Testmonials/>
      <Client/>
      <Footer/>
      <BackToTop/>
      <Chatboat/>
    </div>
  )
}

export default App
