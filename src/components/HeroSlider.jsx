import { useState, useEffect } from 'react';
import './heroSlider.css';

// ⏱️ SPEED CONTROL — yahan value change karo (milliseconds mein)
const SLIDE_DURATION = 6000; // 6000 = 6 sec

const slides = [
  {
    image: '/images/hero-bg1.jpg',
    eyebrow: 'We Create. We Present. We Inspire.',
    title: 'DARSHAN PRODUCTION',
    text: 'We create and present meaningful cinema and live performances that entertain, inspire and connect.',
    textColor: '#f4efe6',
  },
  {
    image: '/images/hero-bg2.jpg',
    eyebrow: 'On Screen. On Stage.',
    title: 'STORIES THAT STAY',
    text: 'From gripping cinematic worlds to soulful theatre, every production carries a piece of who we are.',
    textColor: '#ffffff',
  },
  {
    image: '/images/hero-bg3.jpg',
    eyebrow: 'Award Winning Cinema',
    title: 'CRAFTED WITH HEART',
    text: 'Five awards and counting — a growing body of work built on honest storytelling.',
    textColor: '#f4efe6',
  },
  {
    image: '/images/hero-bg4.jpg',
    eyebrow: 'Behind Every Frame',
    title: 'A STORY WORTH TELLING',
    text: 'Every project begins with a spark of imagination and ends with something the audience carries forever.',
    textColor: '#ffffff',
  },
  {
    image: '/images/hero-bg5.jpg',
    eyebrow: 'From Script To Screen',
    title: 'MAKING MOMENTS MATTER',
    text: 'We collaborate closely with writers, actors and crew to bring authentic stories to life.',
    textColor: '#f4efe6',
  },
  {
    image: '/images/hero-bg6.jpg',
    eyebrow: 'Live On Stage',
    title: 'THEATRE THAT MOVES YOU',
    text: 'Our stage productions bring raw emotion and powerful performances directly to the audience.',
    textColor: '#ffffff',
  },
  {
    image: '/images/hero-bg7.jpg',
    eyebrow: 'Our Journey Continues',
    title: 'ALWAYS CREATING NEXT',
    text: 'With every new project, we push our craft further and reach audiences in new and meaningful ways.',
    textColor: '#f4efe6',
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(t);
  }, []);

  const slide = slides[active];

  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${slide.image})` }}
    >
      <div className="hero__glow" />
      <div className="hero__inner" style={{ color: slide.textColor }}>
        <span className="eyebrow" style={{ color: slide.textColor }}>
          {slide.eyebrow}
        </span>
        <h1
          className="hero__title"
          style={{ color: slide.textColor }}
          key={active}
        >
          {slide.title}
        </h1>
        <p className="hero__text" style={{ color: slide.textColor }}>
          {slide.text}
        </p>
        <div className="hero__ctas">
          <a href="#movies" className="btn btn-gold">Explore Movies →</a>
        </div>
      </div>
    </section>
  );
}