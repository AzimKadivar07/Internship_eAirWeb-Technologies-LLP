import React from 'react'
import { Link } from 'react-router-dom'

const Navbarf = () => {
  return (
    <div className='Container'>
        <div className='logo'>
           <img src="https://th.bing.com/th/id/OIP.rmmVdkg8SevE13am_Hc19gHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" alt="logo" />
        </div>
        <div className='nav-Container'>
        <div className='navbar'>
            <Link to="/">Home</Link>
          <Link to="/About">About</Link>
         <Link to="/Service">Service</Link>
          <Link to="/Contact">Contact</Link>
        </div>
        </div>
    </div>
  )
}

export default Navbarf