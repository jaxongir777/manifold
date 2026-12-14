import React from 'react'
import './Footer.css'

const Footer = () => {
  const navColumns = [
    [
      { label: 'Services', href: '#services' },
      { label: 'About Us', href: '#about' },
    ],
    [
      { label: 'Email Marketing Audit', href: '#audit' },
      { label: 'Portfolio', href: '#portfolio' },
    ],
    [
      { label: 'Blog', href: '#blog' },
      { label: 'Privacy Policy', href: '#privacy' },
    ],
  ]

  return (
    <footer className='footer-section'>
      <div className='container'>
        <div className='footer-top'>
          {/* Chap taraf: MANIFOLD brend logotipi */}
          <a href='#top' className='footer-logo' aria-label='Manifold Home'>
            <span className='footer-logo-text'>MANIFOLD</span>
          </a>

          {/* O'rta qism: 3 ta ustunli havolalar */}
          <nav className='footer-nav' aria-label='Footer navigation'>
            {navColumns.map((col, colIndex) => (
              <ul className='footer-col' key={colIndex}>
                {col.map((link) => (
                  <li className='footer-item' key={link.label}>
                    <a className='footer-link' href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>

          {/* O'ng taraf: Ijtimoiy tarmoq ikonkalari (Twitter, LinkedIn, Facebook) */}
          <div className='footer-socials'>
            <a
              href='#twitter'
              className='social-btn'
              aria-label='Twitter'
            >
              <svg viewBox='0 0 24 24' width='14' height='14' fill='currentColor'>
                <path d='M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z' />
              </svg>
            </a>

            <a
              href='#linkedin'
              className='social-btn'
              aria-label='LinkedIn'
            >
              <svg viewBox='0 0 24 24' width='14' height='14' fill='currentColor'>
                <path d='M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z' />
              </svg>
            </a>

            <a
              href='#facebook'
              className='social-btn'
              aria-label='Facebook'
            >
              <svg viewBox='0 0 24 24' width='14' height='14' fill='currentColor'>
                <path d='M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z' />
              </svg>
            </a>
          </div>
        </div>

        {/* Pastki qism: Rasmdagidek gorizontal chiziq va psevdo-elementli qizil nur */}
        <div className='footer-bottom'>
          <p className='footer-copy'>© 2026 MANIFOLD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
