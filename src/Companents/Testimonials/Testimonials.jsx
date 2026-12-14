import React from 'react'
import './Testimonials.css'

// O'ng tarafdagi rasmni o'zingizdagi fayl yo'li bilan almashtiring
import teamPhoto from './testimonials-photo.png'

const testimonialsData = [
  {
    id: 1,
    quote:
      'You have ensured a systematic approach to our email strategy and helped us streamline all chaotic thoughts and ideas we had about our emails!',
    author: 'Natalia Pereldik,',
    role: 'CEO, Funexpected Games'
  },
  {
    id: 2,
    quote:
      'You have shown great professionalism and attention to detail when it comes to email marketing!',
    author: 'Ron Shalev',
    role: 'Founder, BYB Media'
  }
];

const Testimonials = () => {
  return (
    <section className='testimonials-section'>
      <div className='container'>
        <div className='testimonials-wrapper'>
          {/* Chap taraf: Sarlavha va fikr kartochkalari */}
          <div className='testimonials-left'>
            <h2 className='testimonials-title'>
              TESTI<span>MONIALS</span>
            </h2>

            <div className='testimonials-list'>
              {testimonialsData.map((item) => (
                <div className='testimonial-card' key={item.id}>
                  <p className='testimonial-quote'>{item.quote}</p>
                  <div className='testimonial-author'>
                    <span className='author-name'>{item.author}</span>
                    <span className='author-role'>{item.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* O'ng taraf: Qizil ramkali rasm */}
          <div className='testimonials-right'>
            <div className='photo-frame'>
              <img src={teamPhoto} alt='Email marketing team working together' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
