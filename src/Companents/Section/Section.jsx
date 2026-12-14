import React from 'react'
import './Section.css'

const Section = () => {
  const items = [
    "EMAIL MARKETING",
    "KLAVIYO EXPERTS",
    "RETENTION STRATEGY",
    "B2C REVENUE GROWTH",
    "AUTOMATED FLOWS",
    "CONVERSION RATE",
    "CAMPAIGN DESIGN"
  ];

  return (
    <section className='marquee-section'>
      <div className='marquee-wrapper'>
        {/* Birinchi aylanuvchi qator */}
        <div className='marquee-track'>
          {items.map((text, index) => (
            <div className='marquee-item' key={`first-${index}`}>
              <span className='marquee-text'>{text}</span>
              <span className='marquee-dot'></span>
            </div>
          ))}
        </div>

        {/* Uzluksiz ulanib ketishi uchun ikkinchi nusxa qator */}
        <div className='marquee-track' aria-hidden="true">
          {items.map((text, index) => (
            <div className='marquee-item' key={`second-${index}`}>
              <span className='marquee-text'>{text}</span>
              <span className='marquee-dot'></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Section
