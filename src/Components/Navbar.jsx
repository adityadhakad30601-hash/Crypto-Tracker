import React from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
      <img src={logo} alt="loading..." className='h-7 w-80 p-0 logo'/>
      <ul>
        <li>Home</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>
      <div className='nav-right'>
        <select name="" id="">
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
            <option value="inr">INR</option>
        </select> 
        <button> SIGNUP ↗</button>
      </div>
    </div>
  )
}

export default Navbar
