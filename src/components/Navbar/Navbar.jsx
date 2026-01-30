import React from 'react'
import "./Navbar.css"
function Navbar() {
  return (
   <nav className="navbar">
    <div className="container nav-inner">
        <h2 className="logo">
            BREW<span>x</span>
        </h2>
        <ul className="nav-links">
            <li>Home</li>
            <li>Menu</li>
            <li>Our Cofee</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
        <div className="btn-container">
            <button className="btn">Order Now</button>
        </div>
    </div>
   </nav>
  )
}

export default Navbar