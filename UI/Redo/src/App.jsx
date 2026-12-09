import React from 'react'
import clear_bg from './assets/clear_bg.jpg'
import "./App.css"
import Header from './components/Header'
import Information from './components/Information'
import ClubList from './components/ClubList'

const App = () => {

  return (
    <div className=" text-lg font-['Unkempt'] text-white [background-image:linear-gradient(90deg,rgba(2,0,36,0.7)_0%,rgba(9,9,121,0.7)_41%,rgba(0,212,255,0.7)_100%),url('./assets/clear_bg.jpg')]">
   <Header/>
   <Information/>
   <ClubList/>
   </div>
  )
}

export default App
