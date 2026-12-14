import React, { useState } from 'react'
import './Article.css'

import caseImg1 from './case-1.svg'
import caseImg2 from './case-2.svg'
import caseImg3 from './case-3.png'
import brandLogoDefault from './lev-haolam-logo.png'

const caseStudies = [
    {
        id: 0,
        image: caseImg1,
        logo: brandLogoDefault,
        brandName: 'Lev Haolam',
        result: '$20K per email campaign',
        type: 'Subscription e-commerce',
        company: 'Lev Haolam',
        product: 'Handmade gifts from Israel',
        platform: 'Klaviyo',
        link: '#lev-haolam'
    },
    {
        id: 1,
        image: caseImg2,
        logo: brandLogoDefault,
        brandName: 'Cyber Gear',
        result: '+38% campaign revenue',
        type: 'E-commerce retail',
        company: 'Cyber Gear Co.',
        product: 'Gaming & tech accessories',
        platform: 'Klaviyo',
        link: '#cyber-gear'
    },
    {
        id: 2,
        image: caseImg3,
        logo: brandLogoDefault,
        brandName: 'Funexpected',
        result: '46% open rate boost',
        type: 'EdTech & family app',
        company: 'Funexpected Labs',
        product: 'Interactive kids learning',
        platform: 'Klaviyo',
        link: '#funexpected'
    }
];

const Article = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
    };

    const current = caseStudies[activeIndex];

    const orderedCards = [
        caseStudies[(activeIndex + 2) % caseStudies.length],
        caseStudies[(activeIndex + 1) % caseStudies.length],
        caseStudies[activeIndex],
    ];

    return (
        <article className='article-section'>
            <div className='container'>
                <div className='article-wrapper'>
                    <div className='cards-stack'>
                        {orderedCards.map((item, idx) => {
                            const isFront = idx === 2;
                            const isMiddle = idx === 1;
                            return (
                                <div
                                    key={item.id}
                                    onClick={() => setActiveIndex(item.id)}
                                    className={`stack-card ${isFront ? 'is-front' : isMiddle ? 'is-middle' : 'is-back'
                                        }`}
                                >
                                    <div className='card-frame'>
                                        <img src={item.image} alt={`${item.company} email campaign`} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className='case-details'>
                        <div className='brand-header'>
                            <img
                                src={current.logo}
                                alt={current.brandName}
                                className='brand-logo'
                            />
                            <span className='brand-name'>{current.brandName}</span>
                        </div>

                        <ul className='case-meta'>
                            <li className='case-row'>
                                <span className='meta-label'>Result:</span>
                                <span className='meta-value result-highlight'>{current.result}</span>
                            </li>
                            <li className='case-row'>
                                <span className='meta-label'>Type:</span>
                                <span className='meta-value'>{current.type}</span>
                            </li>
                            <li className='case-row'>
                                <span className='meta-label'>Company:</span>
                                <span className='meta-value'>{current.company}</span>
                            </li>
                            <li className='case-row'>
                                <span className='meta-label'>Product:</span>
                                <span className='meta-value'>{current.product}</span>
                            </li>
                            <li className='case-row'>
                                <span className='meta-label'>Platform:</span>
                                <span className='meta-value'>{current.platform}</span>
                            </li>
                        </ul>

                        <a href={current.link} className='learn-more-btn'>
                            LEARN MORE
                        </a>

                        <div className='slider-arrows'>
                            <button
                                type='button'
                                onClick={handlePrev}
                                className='arrow-btn'
                                aria-label='Previous case study'
                            >
                                &lt;
                            </button>
                            <button
                                type='button'
                                onClick={handleNext}
                                className='arrow-btn'
                                aria-label='Next case study'
                            >
                                &gt;
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default Article
