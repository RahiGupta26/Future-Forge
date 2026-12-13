import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GamepadIcon, TrendingUpIcon, BrainIcon, FileTextIcon } from '../common/NeoIcons';
import { careerData } from '../../data/careerData';
import '../../styles/Features.css';

const HIRING_COMPANIES = [
  {
    name: 'Google',
    logo: (
      <svg viewBox="0 0 120 32" width="110" height="26" aria-label="Google">
        <text x="60" y="23" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="20" fill="#141210">
          <tspan fill="#4285F4">G</tspan>
          <tspan fill="#EA4335">o</tspan>
          <tspan fill="#FBBC05">o</tspan>
          <tspan fill="#4285F4">g</tspan>
          <tspan fill="#34A853">l</tspan>
          <tspan fill="#EA4335">e</tspan>
        </text>
      </svg>
    )
  },
  {
    name: 'Microsoft',
    logo: (
      <svg viewBox="0 0 140 32" width="124" height="26" aria-label="Microsoft">
        <rect x="6" y="7" width="8" height="8" fill="#F25022" />
        <rect x="15" y="7" width="8" height="8" fill="#7FBA00" />
        <rect x="6" y="16" width="8" height="8" fill="#00A4EF" />
        <rect x="15" y="16" width="8" height="8" fill="#FFB900" />
        <text x="31" y="22" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="17" fill="#141210">Microsoft</text>
      </svg>
    )
  },
  {
    name: 'Amazon',
    logo: (
      <svg viewBox="0 0 120 32" width="110" height="26" aria-label="Amazon">
        <text x="60" y="20" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="19" fill="#141210">amazon</text>
        <path d="M32 24c16 6 38 6 56-1" stroke="#FF9900" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Stripe',
    logo: (
      <svg viewBox="0 0 110 32" width="96" height="26" aria-label="Stripe">
        <text x="55" y="23" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="21" fill="#635BFF">stripe</text>
      </svg>
    )
  },
  {
    name: 'Netflix',
    logo: (
      <svg viewBox="0 0 120 32" width="108" height="26" aria-label="Netflix">
        <text x="60" y="23" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="20" letterSpacing="1.5" fill="#E50914">NETFLIX</text>
      </svg>
    )
  },
  {
    name: 'Atlassian',
    logo: (
      <svg viewBox="0 0 140 32" width="124" height="26" aria-label="Atlassian">
        <path d="M12 24h8l4-10-4-6-8 16z" fill="#2684FF" />
        <path d="M21 15l5 9h7L25 8l-4 7z" fill="#0052CC" />
        <text x="40" y="22" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="16" fill="#141210">Atlassian</text>
      </svg>
    )
  },
  {
    name: 'Adobe',
    logo: (
      <svg viewBox="0 0 120 32" width="108" height="26" aria-label="Adobe">
        <polygon points="10,25 18,7 26,25 21,25 18,17 15,25" fill="#FF0000" />
        <text x="34" y="22" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="18" fill="#141210">Adobe</text>
      </svg>
    )
  },
  {
    name: 'Razorpay',
    logo: (
      <svg viewBox="0 0 130 32" width="118" height="26" aria-label="Razorpay">
        <polygon points="10,24 18,7 24,7 18,19 25,19 21,24" fill="#3395FF" />
        <text x="32" y="22" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="16" fill="#072654">Razorpay</text>
      </svg>
    )
  }
];

function WhyFutureForge() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.scroll-reveal');
    if (cards) {
      cards.forEach((card) => observer.observe(card));
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <GamepadIcon size={22} />,
      title: 'Interactive Career Simulator',
      description: 'Step into the shoes of a Software Engineer, Cloud Architect, or Data Scientist. Discover hourly routines, real milestone timelines, and portfolio projects.',
      peelDir: 'peel-tl',
      peelColor: '#D04060'
    },
    {
      icon: <TrendingUpIcon size={22} />,
      title: 'Salary & Milestone Growth',
      description: 'Explore verified industry compensation projections from entry-level to Lead & Executive roles, visualized in animated dynamic bar charts.',
      peelDir: 'peel-tr',
      peelColor: '#EBB956'
    },
    {
      icon: <BrainIcon size={22} />,
      title: '24/7 AI Career Mentorship',
      description: 'Ask deep technical questions, roadmap inquiries, or interview scenarios. Get tailored advice specifically formatted for your chosen tech career.',
      peelDir: 'peel-bl',
      peelColor: '#EBB956'
    },
    {
      icon: <FileTextIcon size={22} />,
      title: 'Keyword Resume Analyzer',
      description: 'Paste your current resume to compute real-time compatibility scores, discover missing core competencies, and receive targeted improvement tips.',
      peelDir: 'peel-br',
      peelColor: '#D04060'
    }
  ];

  return (
    <section className="features" ref={sectionRef} id="why-future-forge">
      <div className="container features-header">
        <div style={{ marginBottom: '16px' }}>
          <span className="neo-eyebrow">The Platform</span>
        </div>
        <h2 className="section-title">
          Why <span className="neo-highlight-rose">Future Forge</span>?
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          Traditional career guidance gives you generic articles. We provide immersive visual simulations,
          practical skill trees, and real-time guidance before you invest years into a career.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`scroll-reveal bs-peel-wrapper ${feature.peelDir}`}
            style={{
              '--peel-color': feature.peelColor,
              transitionDelay: `${index * 0.12}s`
            }}
          >
            <div className="bs-peel-back" aria-hidden="true" />
            <div className="bs-peel-mid" aria-hidden="true" />
            <article className="feature-card bs-peel-front">
              <div className="feature-card-top">
                <div className="feature-icon">{feature.icon}</div>
                <span className="feature-index-badge">0{index + 1}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </article>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '52px' }}>
        <Link
          to="/careers"
          className="hero-cta-primary bs-shadow-drop"
          style={{ textDecoration: 'none' }}
        >
          Explore All {careerData.length} Career Tracks →
        </Link>
      </div>

      {/* Neoflux Infinite Auto-Scrolling Hiring Companies Marquee */}
      <div className="companies-marquee-section">
        <p className="companies-marquee-eyebrow">
          Trusted hiring partners &middot; Top companies you can land a role at
        </p>
        <div className="companies-marquee-mask">
          <div className="neoflux-marquee">
            {[...HIRING_COMPANIES, ...HIRING_COMPANIES].map((company, idx) => (
              <div key={`${company.name}-${idx}`} className="company-marquee-card">
                {company.logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyFutureForge;
