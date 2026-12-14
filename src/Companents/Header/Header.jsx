import React from 'react'
import Logo from './logo.svg'
import './Header.css'

const Header = () => {
  return (
    <>
      <header className='header'>
             <div className='container'>
                 <div className='header-container'>
                     <img src={Logo} alt="" />
                     <ul className='header-list'>
                        <li><a className='header-link' href="#">Services</a></li>
                        <li><a className='header-link' href="#">Portfolio</a></li>
                        <li><a className='header-link' href="#">Email Marketing Audit</a></li>
                     </ul>
                     <button className='header-btn'><a className='header-link' href="#">CONTACT US</a></button>
                 </div>
             </div>
      </header>
    </>
  )
}

export default Header