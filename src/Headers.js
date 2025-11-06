import React from 'react'
import {Link} from 'react-router-dom'
import './css/Headfoot.css'
const Headers = () => {
  return (
    <div className='Header'>
        <div className='logo-cont'>
            <img src="https://yellowfoodie.netlify.app/static/media/Logo.e04f4319ea0059a833b1ca8d03810b60.svg" alt="logoimage" className='logo' />
        </div>
        <div>
            <ul className='Header-items'>
                <Link to='/'><li>Home</li></Link>
                <Link to='/about'><li>About</li></Link>
                <Link to='/contact'><li>Contact</li></Link>
            </ul>
        </div>
    </div>
  )
}

export default Headers