import React from 'react'
import Logo from "../assets/Logo.svg"
import Icon from "../assets/Frame 551.svg"

const Header = () => {
  return (
    <div className='border-b-[1px] border-solid border-gray-500'>
        <header className='max-w-[1100px] m-auto mt-20 mb-[20px]'>
            <nav className='flex justify-between items-center'>
                <img src={Logo} alt="" />
                <ul className='flex justify-center items-center gap-12'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Sign Up</a></li>
                </ul>
                <div className='flex justify-center items-center gap-12'>
                    <input type="text" placeholder='What are you looking for?' className='w-[210px] h-[35px] outline-none text-[12px] font-semibold pl-4 text-[#000000] bg-[#F5F5F5]'/> 
                    <img src={Icon} alt="" />
                </div>
            </nav>
        </header>
    </div>
  )
}

export default Header