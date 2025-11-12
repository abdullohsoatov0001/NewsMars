import React from 'react'
import { Routes, Route } from "react-router-dom"
import Header from './Components/Header/Header'
import Section from './Components/Section/Section1/Section'
import AboutUs from './Components/Section/About/AboutUs.jsx'
import Contacts from './Components/Section/Contacts/Contacts'
import Footer from './Components/Footer/Footer'
import Home from './Components/Home/Home.jsx'
import News from './Components/For Links/News/News.jsx'
import Nav from './Components/Nav/Nav.jsx'
const App = () => {
  return (
    <div>
       <Nav/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/news' element={<News />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
