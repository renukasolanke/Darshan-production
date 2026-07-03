import { useState, useEffect } from 'react';
import './nataksBanner.css';

import nataksImg1 from '../assets/nataks/nataks1.jpg';
import nataksImg2 from '../assets/nataks/nataks2.jpg';
import nataksImg3 from '../assets/nataks/nataks3.jpg';
import nataksImg4 from '../assets/nataks/nataks4.jpg';

const images = [nataksImg1, nataksImg2, nataksImg3, nataksImg4];

export default function NataksBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((a) => (a + 1) % images.length);
    }, 4000); // har 4 second mein next image
    return () => clearInterval(t);
  }, []);

  return (
    <section id="nataks" className="nataks-banner">
      <div className="container nataks-banner__inner">
        <div className="nataks-banner__text">
          <span className="eyebrow">Nataks &amp; Live Performances</span>
          <h2>Bringing Stories To Life On Stage</h2>
          <p>From powerful dramas to soulful performances, our nataks are crafted to entertain and leave a lasting impact.</p>
          <a href="https://natakwala.com/" target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            Explore Nataks →
          </a>
        </div>

        <div className="nataks-banner__visual">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Natak performance ${i + 1}`}
              className={`nataks-banner__img ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}