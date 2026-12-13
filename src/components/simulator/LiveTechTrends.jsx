import { useState, useEffect, useCallback } from 'react';

function LiveTechTrends({ career }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const getTagForCareer = (id) => {
    switch (id) {
      case 'software-engineer':
        return 'javascript';
      case 'web-developer':
        return 'webdev';
      case 'frontend-developer':
        return 'frontend';
      case 'backend-developer':
        return 'backend';
      case 'vibe-coding':
        return 'productivity';
      case 'ai-engineer':
        return 'ai';
      case 'machine-learning-engineer':
        return 'machinelearning';
      case 'data-scientist':
      case 'data-analyst':
        return 'datascience';
      case 'cloud-architect':
        return 'devops';
      case 'cybersecurity-analyst':
        return 'security';
      case 'ux-designer':
        return 'design';
      case 'video-editor':
        return 'creative';
      case 'mobile-developer':
        return 'mobile';
      default:
        return 'career';
    }
  };

  const currentTag = getTagForCareer(career?.id);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchArticles = useCallback(async (pageNum, isLoadMore = false) => {
    setLoading(true);
    setError(null);

    try {
      let url = `https://dev.to/api/articles?tag=${currentTag}&page=${pageNum}&per_page=6`;
      const res = await fetch(url);

      if (!res.ok) {
        throw new Error(`API error: ${res.statusText} (${res.status})`);
      }

      const data = await res.json();

      if (data.length < 6) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }

      if (isLoadMore) {
        setArticles(prev => [...prev, ...data]);
      } else {
        setArticles(data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch live industry articles. Please check connection.');
    } finally {
      setLoading(false);
    }
  }, [currentTag]);

  useEffect(() => {
    fetchArticles(1, false);
    setPage(1);
  }, [career, fetchArticles]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchArticles(nextPage, true);
  };

  const displayedArticles = articles.filter(a => {
    if (!debouncedSearch) return true;
    return (
      a.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      a.description.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  });

  return (
    <div className="live-tech-trends" style={{ animation: 'fadeInUp 0.4s ease' }}>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div>
          <h2 style={{
            fontSize: '1.6rem',
            fontFamily: 'var(--font-display)',
            margin: '0 0 6px 0',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            🌐 Live Industry Trends & Tech News
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '1.12rem' }}>
            Real-time insights consumed from Dev.to REST API for modern <strong>#{currentTag}</strong> workflows.
          </p>
        </div>

        <div style={{ position: 'relative', minWidth: '240px' }}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter articles..."
            style={{
              padding: '9px 14px 9px 36px',
              borderRadius: '4px',
              border: '2px solid var(--border-color)',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--shadow-btn)',
              fontSize: '1.04rem',
              outline: 'none',
              width: '100%'
            }}
          />
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.85rem' }}>
            🔍
          </span>
        </div>
      </div>

      {error && (
        <div style={{
          padding: '24px',
          background: 'var(--bg-secondary)',
          border: '2px solid #D04060',
          boxShadow: '4px 4px 0 0 #D04060',
          borderRadius: '0px',
          textAlign: 'center',
          color: '#D04060',
          marginBottom: '24px'
        }}>
          <p style={{ margin: '0 0 12px 0', fontWeight: 600 }}>{error}</p>
          <button
            onClick={() => fetchArticles(page, false)}
            className="bs-shadow-drop"
            style={{
              padding: '8px 20px',
              background: '#D04060',
              color: 'white',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Retry Connection 🔄
          </button>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '22px'
      }}>
        {displayedArticles.map((article) => (
          <article
            key={article.id}
            style={{
              background: 'var(--bg-secondary)',
              border: '2px solid var(--border-color)',
              borderRadius: '0px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: 'var(--shadow-card)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
          >
            {article.cover_image && (
              <img
                src={article.cover_image}
                alt={article.title}
                style={{
                  width: '100%',
                  height: '140px',
                  objectFit: 'cover',
                  border: '2px solid var(--border-color)',
                  borderRadius: '0px',
                  marginBottom: '14px'
                }}
              />
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <img
                src={article.user.profile_image_90}
                alt={article.user.name}
                style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1.5px solid #000' }}
              />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                {article.user.name}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                {article.reading_time_minutes} min read
              </span>
            </div>

            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.08rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              margin: '0 0 10px 0',
              lineHeight: 1.35
            }}>
              {article.title}
            </h3>

            <p style={{
              fontSize: '1.02rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
              margin: '0 0 16px 0',
              flex: 1
            }}>
              {article.description}
            </p>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '12px',
              borderTop: '2px solid var(--border-color)',
              fontSize: '0.96rem'
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                💖 {article.positive_reactions_count} reactions
              </span>
              <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="bs-arrow-slide"
                style={{
                  color: 'var(--accent-primary)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>Read Article</span>
                <span className="bs-arrow-slide-target">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div className="spinner" style={{ margin: '0 auto 12px auto' }}></div>
          <span style={{ color: 'var(--text-secondary)', fontSize: '1.06rem' }}>
            Fetching latest {currentTag} industry dispatches...
          </span>
        </div>
      )}

      {!loading && hasMore && articles.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <button
            onClick={handleLoadMore}
            className="bs-shadow-drop"
            style={{
              padding: '10px 28px',
              background: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.08rem',
              cursor: 'pointer'
            }}
          >
            Load More Articles (Page {page + 1}) ↓
          </button>
        </div>
      )}
    </div>
  );
}

export default LiveTechTrends;
