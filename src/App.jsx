import React from 'react'
import { Routes, Route } from "react-router-dom"
import Header from './Components/Header/Header'
import Section from './Components/Section/Section1/Section'
import AboutUs from './Components/Section/Teachers/AboutUs'
import Contacts from './Components/Section/Contacts/Contacts'
import Footer from './Components/Footer/Footer'
import Home from './Components/Home/Home.jsx'
import News from './Components Admin/News/News.jsx';
const App = () => {
  return (
    <div>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/news' element={<News />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
