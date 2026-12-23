import React from 'react'
import { Link, Outlet } from 'react-router-dom'


const Aboutf = () => {
    return (
        <div className='about'>
            <h1>About Our Company</h1>

            <p>Welcome to TechNova Solutions!</p>

            <h2>Learn More About Us</h2>

            <div className="about-links">
                <Link to="Team">Our Team</Link>
                <Link to="Mission">Our Mission</Link>
            </div>

            <Outlet />
        </div>
    )
}

export default Aboutf