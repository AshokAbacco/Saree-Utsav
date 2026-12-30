import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sarees, moods } from './data.js';
import { Saree, price } from './components.jsx';
import Hero from './pages/Hero.jsx';

gsap.registerPlugin(ScrollTrigger);
const types = ['All', ...new Set(sarees.map((s) => s.type))];

export default function App() {
  const root = useRef(null);
  const [mood, setMood] = useState(0);
  const [type, setType] = useState('All');
  const shown = sarees.filter((s) => type === 'All' || s.type === type);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline()
        .from('.intro b', { yPercent: 110, duration: 0.8, ease: 'power3.out' })
        .to('.intro', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.4')
        .set('.intro', { display: 'none' });
      gsap.fromTo('.hanger', { rotate: 9 }, {
        rotate: 0, duration: 2, stagger: 0.1, ease: 'elastic.out(1, 0.3)',
        scrollTrigger: { trigger: '.rail', start: 'top 75%' },
      });
    });
    mm.add('(prefers-reduced-motion: reduce)', () => { gsap.set('.intro', { display: 'none' }); });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <div className="intro" aria-hidden="true"><span><b>Saree Utsav</b></span></div>
      <Hero />

      <section id="moods">
        <h2>Six moods</h2>
        <div className="arches">
          {moods.map((m, i) => (
            <button key={m} className="arch" style={{ background: sarees[i].colour }}
              aria-pressed={i === mood} onClick={() => setMood(i)} onMouseEnter={() => setMood(i)}>
              <span>{m}</span>
            </button>
          ))}
        </div>
      </section>

      <section id="shop">
        <h2>Find your saree</h2>
        <div className="filters">
          {types.map((t) => <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}
        </div>
        <div className="cards">
          {shown.map((s) => (
            <article key={s.id}><Saree saree={s} /><h3>{s.name}</h3><p>{price(s.price)}</p></article>
          ))}
        </div>
      </section>

      <section id="rail">
        <h2>Every silk, on the rail</h2>
        <div className="rail">
          {sarees.map((s) => (
            <button key={s.id} className="hanger" aria-label={`Shop ${s.name}`}
              onClick={() => document.getElementById('shop').scrollIntoView()}>
              <Saree saree={s} />
            </button>
          ))}
        </div>
      </section>
      <footer>Saree Utsav</footer>
    </div>
  );
}
