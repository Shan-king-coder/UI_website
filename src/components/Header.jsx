import React from 'react'

const Header = () => {
  return (
    <div className="bg-[url('./assets/clear_bg.jpg')] 
    h-screen bg-no-repeat bg-cover bg-center flex 
    justify-center items-center">
      <h1 className=" py-4 flex-col h-[80%] 
      justify-between flex font-black text-color-1 text-6xl">
        <div>Discover Interest</div>
        <div>Find Passions</div>
        <div>Develop Capacity</div>
      </h1>
    </div>
  )
}

export default Header
