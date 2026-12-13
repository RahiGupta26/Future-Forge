import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div
      className="neo-grid-bg"
      style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'calc(var(--navbar-height) + 24px) 24px 48px'
      }}
    >
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '2px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          padding: '48px 36px',
          maxWidth: '520px'
        }}
      >
        <span style={{ fontSize: '4rem', display: 'block' }}>🌌</span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2.4rem', margin: '16px 0 10px 0', color: 'var(--text-primary)' }}>
          404 &mdash; Page Not Found
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', fontSize: '1.22rem', lineHeight: 1.65 }}>
          The path you are looking for does not exist in the Future Forge career cosmos.
        </p>
        <Link
          to="/"
          className="hero-cta-primary bs-shadow-drop"
          style={{ textDecoration: 'none' }}
        >
          ← Back to Safety (Home)
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
