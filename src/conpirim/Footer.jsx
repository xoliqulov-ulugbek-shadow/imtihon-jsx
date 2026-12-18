
import React from 'react'
import logo_white from "../assets/LOgo_white.png"

const Footer = () => {
  return (
    <footer className="bg-black text-white py-7 mt-10">
      <div className="max-w-[1100px] m-auto flex items-center justify-between">
        <img src={logo_white} alt="Logo" className="w-32" />

        <div className="flex gap-14 text-white">
          <a href="#">Home</a>
          <a href="#">Contact</a>
          <a href="#">About</a>
          <a href="#">Sign Up</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
