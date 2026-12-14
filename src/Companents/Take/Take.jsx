import React from 'react'
import './Take.css'

const Take = () => {
    const activities = [
        "Planning",
        "Design",
        "Copywriting",
        "Analytics",
        "Deliverability",
        "Automation"
    ];

    return (
        <section className='take-section'>
            <div className='container'>
                <div className='take-card'>
                    <div className='take-top'>
                        <div className='take-left'>
                            <h2 className='take-title'>
                                WE <span>TAKE CARE</span> <br />
                                OF ALL YOUR EMAIL <br />
                                MARKETING ACTIVITIES
                            </h2>
                        </div>

                        <div className='take-right'>
                            <ul className='take-list'>
                                {activities.map((item, index) => (
                                    <li className='take-item' key={index}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className='take-bottom'>
                        <p className='take-desc'>
                            <span className='take-accent'>For midsize businesses</span>, we become your budget-friendly email
                            marketing team, ensuring revenue from emails at a fraction
                            of in-house costs. Discover how it works!
                        </p>

                        <span className='take-divider' aria-hidden="true"></span>

                        <p className='take-desc'>
                            <span className='take-accent'>For email marketers at larger companies</span>, we enhance your
                            productivity by handling execution, allowing you to focus on
                            strategy. Learn why we are your support, not your competition!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Take
