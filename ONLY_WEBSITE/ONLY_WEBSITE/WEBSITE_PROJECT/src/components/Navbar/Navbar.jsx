import React from 'react'
import "./Navbar.css"

export default function Navbar() {
  return (
    <div>
        <header>
            <p className="logo">DEWI</p>
            <nav>
                <ul>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Portfolio</a></li>
                    <li><a href="#">Team</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </nav>
            <button>Get Started </button>
        </header>
    </div>
  )
}
