import React from 'react'
import './Hero.css'

const Hero = () => {
    return (
        <>
            <div className='hero'>
                <div className='container'>
                    <div className='hero-container'>
                        <ul className='hero-list'>
                            <li className='hero-item'>
                                <h1 className='hero-title'>
                                    <span>Boost</span> your email <br />
                                    marketing results!
                                </h1>
                                <p className='hero-text'>
                                    We help B2C brands grow their email-attributed revenue
                                </p>
                            </li>
                            <button className='hero-btn'>
                                <a className='hero-link' href="#">Boost your results</a>
                            </button>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero
