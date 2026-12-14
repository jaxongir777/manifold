import React from 'react'
import './Main.css'

const Main = () => {
    const reasons = [
        "Your email revenue is 20% or less",
        "You need ideas to grow your email channel",
        "You want expert help with implementing strategies",
        "Your competitors' emails outperform yours",
        "Email deliverability became a problem"
    ];

    return (
        <main className='main-section'>
            <div className='container'>
                <div className='main-card'>
                    <div className='main-left'>
                        <h2 className='main-title'>
                            WE ARE HERE <br />
                            TO <span>HELP</span> WHEN:
                        </h2>
                    </div>

                    <div className='main-right'>
                        <ul className='main-list'>
                            {reasons.map((item, index) => (
                                <li className='main-item' key={index}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main
