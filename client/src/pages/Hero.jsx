import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './hero.css';

const looks = [
  { name: 'Royal Purple Silk', price: 29800 },
  { name: 'Emerald Green Silk', price: 24500 },
  { name: 'Haldi Gold Silk', price: 22800 },
  { name: 'Maroon Kanchi Silk', price: 31200 },
  { name: 'Peacock Blue Silk', price: 26400 },
  { name: 'Rani Pink Silk', price: 27900 },
].map((look, i) => ({ ...look, image: `/Hero/hero${i + 1}.png` }));

export default function Hero() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const look = looks[active];
  const go = (step) => setActive((i) => (i + step + looks.length) % looks.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.word', { yPercent: 120, rotate: 6, duration: 1.1, stagger: 0.12, delay: 2, ease: 'power4.out' });
      gsap.from('.hero-nav, .hero-copy, .picker', { y: 30, opacity: 0, delay: 2.4, stagger: 0.15 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="hx">
      {looks.map((l, i) => (
        <img key={l.image} className={i === active ? 'slide on' : 'slide'} src={l.image} alt={i === active ? l.name : ''} />
      ))}

    

      <h1 className="title">
        <span className="left"><span className="word">Every</span><span className="word">drape,</span></span>
        <span className="right"><span className="word">a new</span><span className="word">utsav.</span></span>
      </h1>

      <div className="hero-copy">
        <p>Silk sarees for weddings, festivals and every day worth dressing up for.</p>
        <a href="#shop">Shop sarees</a>
      </div>

      <div className="picker">
        <div className="thumbs">
          <button onClick={() => go(-1)} aria-label="Previous saree">‹</button>
          {looks.map((l, i) => (
            <button key={l.image} className="thumb" aria-label={l.name} aria-pressed={i === active} onClick={() => setActive(i)}>
              <img src={l.image} alt="" />
            </button>
          ))}
          <button onClick={() => go(1)} aria-label="Next saree">›</button>
        </div>
        <h2>{look.name}</h2>
        <p>₹{look.price.toLocaleString('en-IN')}</p>
      </div>

      <div className="ticker" aria-hidden="true">
        <div>{'✦ Wedding silks ✦ Festive drapes ✦ Temple borders ✦ Everyday cottons '.repeat(6)}</div>
      </div>
    </section>
  );
}