import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleBookmark, selectIsBookmarked } from '../store/slices/bookmarksSlice';
import { careerData } from '../data/careerData';
import SimulatorDashboard from '../components/simulator/SimulatorDashboard';
import { HeartIcon, BrainIcon, FileTextIcon } from '../components/common/NeoIcons';

function SimulatorPage() {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const career = careerData.find(c => c.id === careerId);
  const isBookmarked = useSelector(selectIsBookmarked(careerId));

  if (!career) {
    return (
      <div style={{
        paddingTop: 'calc(var(--navbar-height) + 60px)',
        paddingBottom: '80px',
        textAlign: 'center',
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <span style={{ fontSize: '3.5rem' }}>🧭</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: '16px', color: 'var(--text-primary)' }}>Career Track Not Found</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '440px', margin: '8px auto 24px auto' }}>
          We could not locate a simulation for &ldquo;{careerId}&rdquo;. Please check the URL or select from our available career paths.
        </p>
        <Link
          to="/careers"
          className="hero-cta-primary bs-shadow-drop"
          style={{ textDecoration: 'none' }}
        >
          ← Return to All Careers
        </Link>
      </div>
    );
  }

  return (
    <div className="simulator-page" style={{ paddingTop: 'calc(var(--navbar-height) + 28px)', paddingBottom: '80px' }}>
      <div className="container">
        {/* Navigation Breadcrumb / Back button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/careers')}
            className="bs-shadow-press"
            style={{
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              borderRadius: '4px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.04rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            ← Back to Careers
          </button>

          {/* Redux Bookmark button */}
          <button
            onClick={() => dispatch(toggleBookmark(career))}
            className="bs-shadow-press"
            style={{
              background: isBookmarked ? 'var(--accent-soft-rose)' : 'var(--bg-secondary)',
              color: isBookmarked ? '#141210' : 'var(--text-primary)',
              borderRadius: '4px',
              padding: '8px 16px',
              cursor: 'pointer',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.04rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <HeartIcon size={16} filled={isBookmarked} />
            <span>{isBookmarked ? 'Saved in Redux' : 'Bookmark Career'}</span>
          </button>
        </div>

        {/* Career Header Banner */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '2px solid var(--border-color)',
          borderRadius: '0px',
          padding: '28px 32px',
          marginBottom: '24px',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'var(--accent-primary)'
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{
              fontSize: '2.6rem',
              background: 'var(--accent-secondary)',
              border: '2px solid #000000',
              boxShadow: '3px 3px 0 0 #000000',
              width: '76px',
              height: '76px',
              borderRadius: '0px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {career.icon}
            </div>

            <div style={{ flex: 1, minWidth: '240px' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--accent-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.12em'
              }}>
                Interactive Simulator
              </span>
              <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', margin: '4px 0 8px 0', color: 'var(--text-primary)' }}>
                {career.title}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.18rem', margin: 0 }}>
                {career.tagline}
              </p>
            </div>

            {/* Quick Action Links */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to={`/mentor?career=${career.id}`}
                className="bs-shadow-drop"
                style={{
                  background: 'var(--bg-ivory)',
                  color: '#141210',
                  padding: '10px 18px',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.04rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <BrainIcon size={16} />
                <span>Ask Mentor</span>
              </Link>
              <Link
                to={`/resume?career=${career.id}`}
                className="bs-shadow-drop"
                style={{
                  background: 'var(--accent-primary)',
                  color: '#FFFFFF',
                  padding: '10px 18px',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.04rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px'
                }}
              >
                <FileTextIcon size={16} />
                <span>Scan Resume</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Simulator Dashboard */}
        <SimulatorDashboard career={career} />
      </div>
    </div>
  );
}

export default SimulatorPage;
