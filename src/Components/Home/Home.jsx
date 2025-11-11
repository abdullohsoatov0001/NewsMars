import React from 'react'
import Header from '../Header/Header'
import Section from '../Section/Section1/Section'
import AboutMarsNews from '../Section/Teachers/AboutUs'
import Contacts from '../Section/Contacts/Contacts'
import Footer from '../Footer/Footer'

const Home = () => {
  return (
    <>
        <Header/>
        <Section/>
        <AboutMarsNews/>
        <Contacts/>
        <Footer/>
    </>
  )
}

export default Home