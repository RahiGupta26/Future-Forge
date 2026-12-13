import Hero from '../components/landing/Hero';
import WhyFutureForge from '../components/landing/WhyFutureForge';
import Testimonials from '../components/landing/Testimonials';
import PricingSection from '../components/landing/PricingSection';
import FaqSection from '../components/landing/FaqSection';
import { Link } from 'react-router-dom';
import { RocketIcon, MessageSquareIcon } from '../components/common/NeoIcons';
import { careerData } from '../data/careerData';

function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <WhyFutureForge />
      <Testimonials />
      <PricingSection />
      <FaqSection />

      <section
        style={{
          padding: '80px 24px',
          textAlign: 'center',
          background: '#EBB956',
          color: '#141210',
          borderTop: '2px solid #000000'
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.9rem, 3.8vw, 2.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              marginBottom: '16px',
              color: '#141210'
            }}
          >
            Ready to Take Control of Your Tech Career?
          </h2>
          <p
            style={{
              fontSize: '1.25rem',
              color: 'rgba(20, 18, 16, 0.78)',
              maxWidth: '660px',
              margin: '0 auto 32px auto',
              lineHeight: 1.65
            }}
          >
            Jump straight into our interactive career simulator, benchmark salaries across top companies,
            and evaluate your resume against industry standards.
          </p>
          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            <Link
              to="/careers"
              className="hero-cta-primary bs-shadow-drop"
              style={{ textDecoration: 'none', padding: '14px 28px', fontSize: '1.15rem' }}
            >
              <span>Browse Careers Now</span>
              <RocketIcon size={18} />
            </Link>
            <Link
              to="/mentor"
              className="hero-cta-secondary bs-shadow-drop"
              style={{ textDecoration: 'none', padding: '14px 28px', fontSize: '1.15rem', background: '#FFFFFF', color: '#141210' }}
            >
              <span>Chat With AI Mentor</span>
              <MessageSquareIcon size={18} />
            </Link>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(20, 18, 16, 0.78)',
              marginTop: '28px'
            }}
          >
            {careerData.length} CAREER TRACKS &middot; 120+ SKILLS MAPPED &middot; FREE FOREVER
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
