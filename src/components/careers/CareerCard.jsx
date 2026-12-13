import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleBookmark, selectIsBookmarked } from '../../store/slices/bookmarksSlice';
import { HeartIcon } from '../common/NeoIcons';

function CareerCard({ career }) {
  const dispatch = useDispatch();
  const isBookmarked = useSelector(selectIsBookmarked(career.id));

  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleBookmark(career));
  };

  return (
    <article
      className="career-card"
      style={{ '--career-color': career.color, position: 'relative' }}
    >
      <button
        type="button"
        onClick={handleBookmarkClick}
        aria-label={isBookmarked ? 'Remove from saved' : 'Save career'}
        title={isBookmarked ? 'Remove from saved careers' : 'Save this career'}
        className="bs-shadow-press"
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: isBookmarked ? 'var(--accent-soft-rose)' : 'var(--bg-ivory)',
          color: '#141210',
          borderRadius: '4px',
          width: '38px',
          height: '38px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 2
        }}
      >
        <HeartIcon size={17} filled={isBookmarked} />
      </button>

      <div
        className="career-card-icon"
        role="img"
        aria-label={career.title}
      >
        {career.icon}
      </div>

      <h3 className="career-card-title">{career.title}</h3>
      <p className="career-card-tagline">{career.tagline}</p>

      {career.skills && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {career.skills.slice(0, 3).map((s, idx) => (
            <span
              key={idx}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                padding: '3px 8px',
                border: '1px solid var(--border-color)',
                fontWeight: 600
              }}
            >
              {s.name}
            </span>
          ))}
          {career.skills.length > 3 && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: 'var(--text-secondary)', alignSelf: 'center', fontWeight: 600 }}>
              +{career.skills.length - 3} more
            </span>
          )}
        </div>
      )}

      <Link
        to={`/careers/${career.id}`}
        className="career-card-cta bs-arrow-slide"
        style={{ textDecoration: 'none' }}
      >
        <span>Start Simulation</span>
        <span className="career-card-cta-arrow bs-arrow-slide-target">↗</span>
      </Link>
    </article>
  );
}

export default CareerCard;
