import { useEffect, useRef, useState } from 'react';
import '../../styles/Preloader.css';

const SCRAMBLE_GLYPHS = '@#$%&*+=-~?/\\|<>^01';
const SUBTITLE_TARGET = 'Career Simulator';
const GLITCH_SLICES = ['0% 0 75% 0', '25% 0 50% 0', '50% 0 25% 0', '75% 0 0 0'];

function Preloader({ onStartReveal, onComplete }) {
  const [backdropHidden, setBackdropHidden] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState('idle'); // 'idle' | 'covering' | 'clearing'
  const [textPhase, setTextPhase] = useState('idle'); // 'idle' | 'in' | 'out'
  const [subIn, setSubIn] = useState(false);
  const [counterIn, setCounterIn] = useState(false);
  const [subtitle, setSubtitle] = useState(SUBTITLE_TARGET);
  const [counter, setCounter] = useState('000');

  const subRevealRef = useRef(null);
  const callbacksRef = useRef({ onStartReveal, onComplete });

  useEffect(() => {
    callbacksRef.current = { onStartReveal, onComplete };
  }, [onStartReveal, onComplete]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      callbacksRef.current.onStartReveal?.();
      callbacksRef.current.onComplete?.();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timeouts = [];
    const rafIds = [];

    const addTimeout = (fn, delay) => {
      const id = window.setTimeout(fn, delay);
      timeouts.push(id);
      return id;
    };

    const animateCounter = (from, to, duration, easeFn) => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const value = Math.round(from + (to - from) * easeFn(t));
        setCounter(String(value).padStart(3, '0'));
        if (t < 1) {
          const nextId = window.requestAnimationFrame(tick);
          rafIds.push(nextId);
        }
      };
      const firstId = window.requestAnimationFrame(tick);
      rafIds.push(firstId);
    };

    const scrambleReveal = (target, duration) => {
      const start = performance.now();
      const len = target.length;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const locked = Math.floor(progress * len);
        let out = '';
        for (let i = 0; i < len; i += 1) {
          if (i < locked) {
            out += target[i];
          } else if (target[i] === ' ') {
            out += ' ';
          } else {
            out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          }
        }
        setSubtitle(out);
        if (progress < 1) {
          const nextId = window.requestAnimationFrame(tick);
          rafIds.push(nextId);
        } else {
          setSubtitle(target);
        }
      };
      const firstId = window.requestAnimationFrame(tick);
      rafIds.push(firstId);
    };

    const triggerBandGlitch = () => {
      const container = subRevealRef.current;
      if (!container) return;

      const bands = GLITCH_SLICES.map((insetClip) => {
        const band = document.createElement('span');
        band.className = 'ff-preloader-glitch-band';
        band.textContent = SUBTITLE_TARGET;
        band.style.clipPath = `inset(${insetClip})`;
        band.setAttribute('aria-hidden', 'true');
        container.appendChild(band);
        return band;
      });

      const pulseA = [5, -6, 4, -3];
      const pulseB = [-4, 5, -2, 3];

      bands.forEach((b, i) => {
        b.style.transform = `translateX(${pulseA[i]}px)`;
      });
      addTimeout(() => {
        bands.forEach((b) => {
          b.style.transform = 'translateX(0)';
        });
      }, 65);
      addTimeout(() => {
        bands.forEach((b, i) => {
          b.style.transform = `translateX(${pulseB[i]}px)`;
        });
      }, 135);
      addTimeout(() => {
        bands.forEach((b) => b.remove());
      }, 260);
    };

    // Stage 0: Blank white page (0ms -> 650ms)
    // Stage 1: Black text enters with upward reveal + scramble + 000 -> 088 counter
    addTimeout(() => {
      setTextPhase('in');
    }, 650);

    addTimeout(() => {
      setSubIn(true);
      scrambleReveal(SUBTITLE_TARGET, 780);
    }, 780);

    addTimeout(() => {
      setCounterIn(true);
      animateCounter(0, 88, 1250, (t) => Math.pow(t, 0.68));
    }, 820);

    // Stage 2: Curved black curtain sweeps up, inverting text to crisp white + band glitch
    addTimeout(() => {
      setCurtainPhase('covering');
    }, 2100);

    addTimeout(() => {
      triggerBandGlitch();
    }, 2600);

    addTimeout(() => {
      setBackdropHidden(true);
      animateCounter(88, 100, 650, (t) => 1 - Math.pow(1 - t, 2));
    }, 2900);

    // Stage 3: Text exits upward, then curved curtain lifts off to reveal main site
    addTimeout(() => {
      setTextPhase('out');
    }, 3600);

    addTimeout(() => {
      setCurtainPhase('clearing');
      callbacksRef.current.onStartReveal?.();
    }, 3950);

    addTimeout(() => {
      callbacksRef.current.onComplete?.();
    }, 4880);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      rafIds.forEach((id) => window.cancelAnimationFrame(id));
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const brandClass = [
    'ff-preloader-reveal ff-preloader-brand-reveal',
    textPhase === 'in' ? 'is-in' : '',
    textPhase === 'out' ? 'is-out' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const subClass = [
    'ff-preloader-reveal ff-preloader-sub-reveal',
    subIn ? 'is-in' : '',
    textPhase === 'out' ? 'is-out' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const counterClass = [
    'ff-preloader-reveal ff-preloader-counter-reveal',
    counterIn ? 'is-in' : '',
    textPhase === 'out' ? 'is-out' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const curtainClass = [
    'ff-preloader-curtain',
    curtainPhase === 'covering' ? 'is-covering' : '',
    curtainPhase === 'clearing' ? 'is-clearing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const backdropClass = [
    'ff-preloader-backdrop',
    backdropHidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className="ff-preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading Future Forge"
    >
      <div className={backdropClass} aria-hidden="true" />
      <div className={curtainClass} aria-hidden="true" />

      <div className="ff-preloader-center">
        <div className="ff-preloader-clip">
          <div className={brandClass}>
            <div className="ff-preloader-brand">FUTURE FORGE</div>
          </div>
        </div>

        <div className="ff-preloader-clip">
          <div className={subClass} ref={subRevealRef}>
            <div className="ff-preloader-sub">{subtitle}</div>
          </div>
        </div>
      </div>

      <div className="ff-preloader-counter-blend">
        <div className="ff-preloader-clip">
          <div className={counterClass}>
            <div className="ff-preloader-counter">{counter}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
