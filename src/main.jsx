import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.voxcom.rollerrush';
const PRIVACY_URL = 'https://sites.google.com/d/1Ecr4bmxwaNzxVeRXQVYgQMNv6VnbPlkX/p/1mrruKG1vYmmWb299mmtfiVaIOAWIqiHz/';
const EMAIL = 'voxcom.online@gmail.com';
const files = import.meta.glob('./assets/*.webp', { eager: true, query: '?url', import: 'default' });
const art = (n) => files[`./assets/${n}.webp`];

/* ====== DROP YOUR MEDIA HERE (put files in /public, leave '' for a placeholder) ====== */
const LANDING_IMAGE = '/hero.webp';   // e.g. '/landing.webp'  (best at 1600x1200)
const TRAILER_ID = 'JKHkKvRRJ3c?si=ygehm6dLQ1Gg1r0H';      // YouTube video id, e.g. 'abc123XYZ00' from youtu.be/abc123XYZ00
// Move videos: set `video` in the `moves` list below, e.g. '/videos/jump.mp4' (16:9)

const moves = [
  { img: '/gameplay-jump.jpg', key: 'SWIPE UP', video: '/jump.mp4', gesture: 'up', title: 'Jump!', text: 'Hop the junk, or land on a shipping container and take the high road.', color: 'var(--sun)' },
  { img: '/gameplay-slide.jpg', key: 'SWIPE DOWN', video: '/slide.mp4', gesture: 'down', title: 'Slide!', text: 'Tuck in low and sneak under whatever wants to take your head off.', color: 'var(--mint)' },
  { img: '/gameplay-boost.jpg', key: 'DOUBLE TAP', video: '/booster.mp4', gesture: 'tap', title: 'Boost!', text: 'Grab a booster, double tap, and watch the city blur past.', color: 'var(--pink)' },
  { img: '/gameplay-run.jpg', key: 'DON\u2019T STOP', video: '/revive.mp4', gesture: 'go', title: 'Revive!', text: 'Take the Second chance with Rush Thunder. How far can you go?', color: 'var(--sky)' },
];

const hazards = [
  ['short_cone', 'Cones', 'Small, orange, smug.'],
  ['barricade', 'Baricade', 'They forget to take that away.'],
  ['shopping_cart', 'Runaway carts', 'Someone never returned it.'],
  ['rolling_tyre', 'Rolling tyres', 'It rolls faster than you think.'],
  ['container', 'Containers', 'Jump on top. Keep skating.'],
];

const skates = [
  ['mystic_redline', 'Mystic Redline', 'MYTHIC', null, 1, '#ff4d5e'],
  ['sunset_rush', 'Sunset Rush', 'SPEED', '1,000', 3, '#ff8a3d'],
  ['pixel_pop', 'Pixel Pop', 'SPEED', '1,500', 3, '#4ad66d'],
  ['sonic_wave', 'Sonic Wave', 'PRO', '4,500', 5, '#38c6ff'],
  ['street_tox', 'Street Tox', 'APEX', '5,300', 8, '#9be22d'],
  ['thunderbolt', 'Thunderbolt', 'APEX', '5,950', 8, '#ffd02f'],
  ['void_reaper', 'Void Reaper', 'MYTHIC', '17,500', 10, '#a97bff'],
];

const Play = ({ children = 'PLAY FREE ON GOOGLE PLAY', className = '' }) => (
  <a className={`btn ${className}`} href={PLAY_URL} target="_blank" rel="noreferrer">▶ {children}</a>
);

/* Adds .in to [data-reveal] elements when they scroll into view. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}

function Moves() {
  const [i, setI] = useState(0);
  const [live, setLive] = useState(false);
  const box = useRef(null);
  const video = useRef(null);
  const m = moves[i];
  const next = () => setI((n) => (n + 1) % moves.length);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const v = video.current;
    if (v) live ? v.play().catch(() => {}) : v.pause();
  }, [live, i]);

  return (
    <section className={`movezone ${live ? 'live' : ''}`} id="moves" style={{ '--c': m.color }}>
      <h2 data-reveal>Learn the moves</h2>
      <div className="block theatre" ref={box}>
        <div className="screen" data-reveal>
          <div className="frame" key={i}>
            {m.video
              ? <video ref={video} src={m.video} poster={m.img} muted playsInline preload="metadata" onEnded={next} />
              : <img src={m.img} alt={`${m.title} gameplay`} />}
            <span className={`gesture ${m.gesture}`} aria-hidden="true">{{ up: '\u261D', down: '\u261F', tap: '\u261D', go: '\u2605' }[m.gesture]}</span>
            <b className="shout" aria-hidden="true">{m.title}</b>
          </div>
        </div>
        <div className="movelist">
          {moves.map((x, n) => (
            <button key={x.title} data-reveal aria-pressed={n === i} style={{ '--c': x.color, '--d': `${n * 0.12}s` }} onClick={() => setI(n)}>
              <span className="tag">{x.key}</span><strong>{x.title}</strong><span className="desc">{x.text}</span>
              {n === i && !x.video && <i onAnimationEnd={next} />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trailer() {
  const [on, setOn] = useState(false);
  return (
    <section className="block trailer" id="trailer">
      <h2 data-reveal>Watch the trailer</h2>
      <div className="tv" data-reveal>
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${TRAILER_ID}?autoplay=1`} title="Roller Rush trailer" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => TRAILER_ID && setOn(true)} disabled={!TRAILER_ID} style={{ backgroundImage: 'url(/roller-rush-menu.jpg)' }}>
            <span className="playdot">▶</span><em>{TRAILER_ID ? 'Play trailer' : 'Trailer coming soon'}</em>
          </button>
        )}
      </div>
    </section>
  );
}

function App() {
  useReveal();
  const [skate, setSkate] = useState(0);
  const [id, name, tier, price, level, color] = skates[skate];

  return (
    <>
      <nav className="nav">
        <a href="#top" className="brand"><img src={art('logo')} alt="Roller Rush" /></a>
        <div className="links"><a href="#new">New</a><a href="#trailer">Trailer</a><a href="#moves">Moves</a><a href="#skates">Skates</a><a href="#loot">Loot</a></div>
        <Play className="small">GET IT</Play>
      </nav>

      <main id="top">
        <header className="hero">
          <div className="sun" />
          <div className="layer far-city" /><div className="layer mid-city" /><div className="layer bushes" />
          <div className="hero-grid">
            <div className="hero-copy">
              <h1><img src={art('logo')} alt="Roller Rush" /></h1>
              <p>One skater. Endless streets.<br />Zero brakes.</p>
              <div className="actions"><Play /><a className="btn alt" href="#trailer">Watch trailer</a></div>
            </div>
            <div className="landing">
              {LANDING_IMAGE
                ? <img className="landing-img" src={LANDING_IMAGE} alt="Roller Rush" />
                : <div className="landing-ph"><span>Landing image</span><small>coming soon</small></div>}
              <a className="drop-card" href="#new">
                <img src={art('skate_mystic_redline')} alt="" />
                <span><b className="tag">NEW DROP</b><strong>Mystic Redline</strong></span>
              </a>
            </div>
          </div>
        </header>

        <div className="tape" aria-hidden="true"><div>{'JUMP ★ SLIDE ★ BOOST ★ DODGE ★ COLLECT ★ REPEAT ★ '.repeat(6)}</div></div>

        <section className="block news" id="new">
          <h2 data-reveal>Fresh in the Rush</h2>
          <div className="bento">
            <article className="card feature redline" data-reveal>
              <span className="tag">NEW SKATE · MYTHIC</span>
              <div className="showcase"><img className="fx" src={art('fx_mystic_redline')} alt="" /><img className="boot" src={art('skate_mystic_redline')} alt="Mystic Redline skate" /></div>
              <h3>Mystic Redline</h3>
              <p>Crimson energy, carbon-black armour. Exclusive to the Rush Cube.</p>
            </article>
            <article className="card feature thunder" data-reveal style={{ '--d': '.12s' }}>
              <span className="tag">NEW · REVIVE THUNDER</span>
              <div className="showcase">
                {[1, 2, 3].map((n) => <img key={n} className={`bolt b${n}`} src={art(`thunder${n}`)} alt="" />)}
                <img className="orb" src={art('revive_bubble')} alt="Revive bubble" />
              </div>
              <h3>Crashed? Strike back!</h3>
              <p>Spend Rush Rubies to revive and a bolt of thunder puts you right back on your wheels.</p>
            </article>
            <article className="card feature cube" data-reveal style={{ '--d': '.24s' }}>
              <span className="tag">NEW · RUSH CUBE</span>
              <div className="showcase"><img className="spinbox" src={art('rush_cube')} alt="Rush Cube" /></div>
              <h3>Spin the Cube</h3>
              <p>Try your luck, and keep an eye out for that red-hot exclusive.</p>
            </article>
          </div>
        </section>

        <Trailer />

        <section className="block story">
          <figure className="panel tilt-l">
            <img src={art('nico')} alt="Nico sitting on a rooftop ledge above the city" loading="lazy" />
            <span className="bubble">One more run?</span>
          </figure>
          <div>
            <h2>Meet Nico</h2>
            <p>He's got a red helmet, blue shades and a whole city to skate through. You've got two thumbs. Weave past the clutter, scoop up coins and see how far he gets before the streets win.</p>
          </div>
        </section>

        <Moves />

        <section className="hazards" id="hazards">
          <h2>Watch your wheels!</h2>
          <div className="hazard-row">
            {hazards.map(([img, title, text]) => (
              <article key={img} className={`hazard ${img}`}>
                <div><img src={art(img)} alt={title} loading="lazy" /></div><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block lab" id="skates">
          <h2>Pick your ride</h2>
          <p className="lede">Every skate leaves its own trail. Tap one and take it for a spin.</p>
          <div className="stage card" style={{ '--c': color }}>
            <div className="ride" key={id}>
              <div className="trail">{[0, 1, 2, 3, 4].map((i) => <img key={i} src={art(`fx_${id}`)} alt="" style={{ '--i': i }} />)}</div>
              <img className="big-skate" src={art(`skate_${id}`)} alt={`${name} skate`} />
            </div>
            <div className="info"><span className="tag">{tier}</span><h3>{name}</h3><p>{price ? `${price} coins · unlocks at level ${level}` : 'Rush Cube exclusive'}</p></div>
          </div>
          <div className="picker">
            {skates.map((s, i) => (
              <button key={s[0]} aria-pressed={i === skate} style={{ '--c': s[5] }} onClick={() => setSkate(i)}>
                <img src={art(`skate_${s[0]}`)} alt="" /><span>{s[1]}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="loot" id="loot">
          <div className="block story">
            <div>
              <h2>Grab the shiny stuff</h2>
              <p>Stack coins for new skates. Hunt rare Rush Rubies, which can get you back on your wheels after a crash. And keep an eye out for mystery rewards.</p>
              <div className="loot-icons">
                <img src="/rush_coin.webp" alt="Rush coin" /><img src="/rush_ruby.webp" alt="Rush Ruby" /><img src="/mystery_bubble.webp" alt="Mystery bubble" />
              </div>
            </div>
            <figure className="panel tilt-r"><img src="/mystery-reward-screen.jpg" alt="Mystery reward screen" loading="lazy" /></figure>
          </div>
        </section>

        <section className="finale">
          <h2>Less talk.<br />More roll!</h2>
          <Play />
          <img className="finale-pigeon" src={art('pigeon2')} alt="" />
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Roller Rush · A VOXCOM game</p>
        <div>
          <a href={PLAY_URL} target="_blank" rel="noreferrer">Google Play</a>
          <a href={PRIVACY_URL} target="_blank" rel="noreferrer">Privacy Policy</a>
          <a href="/account-deletion.html">Account Deletion</a>
          <a href={`mailto:${EMAIL}`}>Contact</a>
        </div>
      </footer>

    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
