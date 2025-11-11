import React from 'react'
import Header from './Components/Header/Header'
import Section from './Components/Section/Section1/Section'
import Teachers from './Components/Section/About/AboutUs'
import AboutUs from './Components/Section/About/AboutUs'
import Contacts from './Components/Section/Contacts/Contacts'
import Footer from './Components/Footer/Footer'
const App = () => {
  return (
    <body className='bg-[#0A0A0F]'>
      <Header/>
      <Section/>
      <AboutUs/>
      <Contacts/>
      <Footer/>
    </body>
  )
}

export default App