import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../common/AnimatedCounter';
import { ZapIcon, BrainIcon } from '../common/NeoIcons';
import { careerData } from '../../data/careerData';
import '../../styles/Hero.css';

const MARQUEE_TOP_ITEMS = [
  'Live previews',
  'Career simulator',
  'Salary roadmaps',
  'AI mentorship',
  'Resume analyzer',
  '14 tech tracks',
  'Live previews',
  'Career simulator',
  'Salary roadmaps',
  'AI mentorship',
  'Resume analyzer',
  '14 tech tracks'
];

const MARQUEE_BOTTOM_ITEMS = [
  'Interactive timelines',
  'Daily routines',
  'Interview prep',
  'Skill trees',
  'Top companies',
  '100% free',
  'Interactive timelines',
  'Daily routines',
  'Interview prep',
  'Skill trees',
  'Top companies',
  '100% free'
];

function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Forge Your Future';
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTypingDone(true);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          <span>Interactive Career Simulator</span>
        </div>

        <div className="hero-title-stage">
          {/* Crossed Artis-style infinite auto-scrolling ribbons just below Hero headline */}
          <div className="hero-crossed-marquees" aria-hidden="true">
            <div className="hero-marquee-strip hero-marquee-strip--dark">
              <div className="hero-marquee-track hero-marquee-track--rtl">
                <ul className="hero-marquee-list">
                  {MARQUEE_TOP_ITEMS.map((item, idx) => (
                    <li key={`a-${idx}`} className="hero-marquee-item">
                      <span className="hero-marquee-star hero-marquee-star--gold">★</span>
                      <span className="hero-marquee-text">{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="hero-marquee-list">
                  {MARQUEE_TOP_ITEMS.map((item, idx) => (
                    <li key={`b-${idx}`} className="hero-marquee-item">
                      <span className="hero-marquee-star hero-marquee-star--gold">★</span>
                      <span className="hero-marquee-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hero-marquee-strip hero-marquee-strip--gold">
              <div className="hero-marquee-track hero-marquee-track--ltr">
                <ul className="hero-marquee-list">
                  {MARQUEE_BOTTOM_ITEMS.map((item, idx) => (
                    <li key={`c-${idx}`} className="hero-marquee-item">
                      <span className="hero-marquee-star hero-marquee-star--rose">★</span>
                      <span className="hero-marquee-text">{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="hero-marquee-list">
                  {MARQUEE_BOTTOM_ITEMS.map((item, idx) => (
                    <li key={`d-${idx}`} className="hero-marquee-item">
                      <span className="hero-marquee-star hero-marquee-star--rose">★</span>
                      <span className="hero-marquee-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <h1 className="hero-title">
            <span className={`hero-title-highlight hero-typewriter${isTypingDone ? ' hero-typewriter-done' : ''}`}>
              {displayText || '\u00A0'}
            </span>
            <br />
            <span className="hero-title-subline">With Future Forge</span>
          </h1>
        </div>

        <p className="hero-description">
          Don't just guess your future career — simulate it today. Explore visual skill roadmaps,
          salary progression, daily routines, and AI mentorship tailored for top tech careers.
        </p>

        <div className="hero-cta-group">
          <Link to="/careers" className="bs-retro" style={{ textDecoration: 'none' }}>
            <span className="bs-retro__layer bs-retro__bottom" aria-hidden="true" />
            <span className="bs-retro__layer bs-retro__middle" aria-hidden="true" />
            <span className="bs-retro__layer bs-retro__top">
              <span>Explore Careers</span>
              <ZapIcon size={17} />
            </span>
          </Link>
          <Link to="/mentor" className="hero-cta-secondary bs-shadow-drop" style={{ textDecoration: 'none' }}>
            <span>AI Career Mentor</span>
            <BrainIcon size={18} />
          </Link>
        </div>
      </div>

      <div className="hero-stats">
        <div className="hero-stat">
          <AnimatedCounter target={careerData.length} duration={1500} suffix="+" />
          <div className="hero-stat-label">Career Paths</div>
        </div>
        <div className="hero-stat">
          <AnimatedCounter target={120} duration={2000} suffix="+" />
          <div className="hero-stat-label">Skills Mapped</div>
        </div>
        <div className="hero-stat">
          <AnimatedCounter target={100} duration={2000} suffix="%" />
          <div className="hero-stat-label">Free &amp; Visual</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
