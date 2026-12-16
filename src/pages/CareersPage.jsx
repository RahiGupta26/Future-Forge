import { useState, useMemo, useRef } from 'react';
import { careerData } from '../data/careerData';
import CareerCard from '../components/careers/CareerCard';
import { SearchIcon } from '../components/common/NeoIcons';
import '../styles/CareerSelection.css';

const CAREERS_PER_PAGE = 6;

function CareersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const resultsTopRef = useRef(null);

  const categories = ['All', 'Development', 'Data & AI', 'Cloud & Security', 'Design', 'Creative'];

  const getCategoryForCareer = (id) => {
    switch (id) {
      case 'software-engineer':
      case 'mobile-developer':
      case 'web-developer':
      case 'frontend-developer':
      case 'backend-developer':
      case 'vibe-coding':
        return 'Development';
      case 'data-scientist':
      case 'ai-engineer':
      case 'machine-learning-engineer':
      case 'data-analyst':
        return 'Data & AI';
      case 'cloud-architect':
      case 'cybersecurity-analyst':
        return 'Cloud & Security';
      case 'ux-designer':
        return 'Design';
      case 'video-editor':
        return 'Creative';
      default:
        return 'Development';
    }
  };

  const filteredCareers = useMemo(() => {
    return careerData.filter((career) => {
      const matchesCategory =
        selectedCategory === 'All' || getCategoryForCareer(career.id) === selectedCategory;

      const query = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !query ||
        career.title.toLowerCase().includes(query) ||
        career.tagline.toLowerCase().includes(query) ||
        career.skills.some(s => s.name.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredCareers.length / CAREERS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * CAREERS_PER_PAGE;
  const paginatedCareers = filteredCareers.slice(startIndex, startIndex + CAREERS_PER_PAGE);
  const rangeStart = filteredCareers.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + CAREERS_PER_PAGE, filteredCareers.length);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    const clampedPage = Math.min(Math.max(page, 1), totalPages);
    setCurrentPage(clampedPage);
    if (resultsTopRef.current) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = resultsTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <div className="careers-page neo-grid-bg" style={{ paddingTop: 'calc(var(--navbar-height) + 40px)', paddingBottom: '88px', minHeight: '85vh' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="neo-eyebrow">
            Explore Career Tracks
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            marginTop: '18px',
            marginBottom: '14px',
            color: 'var(--text-primary)'
          }}>
            Find Your Dream <span className="neo-highlight">Tech Career</span>
          </h1>
          <p style={{ fontSize: '1.22rem', color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto' }}>
            Choose any career path below to step into its complete interactive simulator — skills roadmap, salary growth, daily timeline, and interview prep.
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          alignItems: 'center',
          marginBottom: '40px'
        }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '540px' }}>
            <span style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'inline-flex',
              color: 'var(--text-primary)'
            }}>
              <SearchIcon size={17} />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by career title, role, or skill (e.g. React, Python)..."
              style={{
                width: '100%',
                padding: '14px 44px 14px 46px',
                borderRadius: '4px',
                border: '2px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-primary)',
                fontSize: '1.1rem',
                outline: 'none',
                boxShadow: 'var(--shadow-md)',
                transition: 'box-shadow 0.15s ease'
              }}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontWeight: 700,
                  fontSize: '1.2rem'
                }}
              >
                &times;
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className="bs-shadow-press"
                style={{
                  padding: '8px 18px',
                  borderRadius: '4px',
                  background: selectedCategory === cat ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: selectedCategory === cat ? '#FFFFFF' : 'var(--text-primary)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.04rem',
                  cursor: 'pointer'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div
          ref={resultsTopRef}
          style={{
            marginBottom: '24px',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.98rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em'
          }}
        >
          {filteredCareers.length === 0 ? (
            <>Showing <strong>0</strong> of {careerData.length} careers</>
          ) : (
            <>
              Showing <strong>{rangeStart}–{rangeEnd}</strong> of <strong>{filteredCareers.length}</strong> careers
              {totalPages > 1 && <> &middot; Page {safePage} of {totalPages}</>}
            </>
          )}
        </div>

        {filteredCareers.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'var(--bg-secondary)',
            borderRadius: '0px',
            border: '2px solid var(--border-color)',
            boxShadow: 'var(--shadow-card)'
          }}>
            <span style={{ fontSize: '2.5rem' }}>🔎</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, marginTop: '12px', color: 'var(--text-primary)' }}>No careers matched your search</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>Try searching for a different skill or clear your filters.</p>
            <button
              onClick={handleResetFilters}
              className="bs-shadow-drop"
              style={{
                marginTop: '18px',
                padding: '10px 22px',
                background: 'var(--accent-primary)',
                color: '#FFFFFF',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="career-grid" style={{ padding: 0 }}>
              {paginatedCareers.map((career) => (
                <CareerCard
                  key={career.id}
                  career={career}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="careers-pagination" aria-label="Career pages">
                <button
                  type="button"
                  className="careers-page-btn"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous careers page"
                >
                  &larr; Prev
                </button>

                {Array.from({ length: totalPages }, (_, idx) => {
                  const pageNumber = idx + 1;
                  const isActive = pageNumber === safePage;
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      className={`careers-page-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => handlePageChange(pageNumber)}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`Page ${pageNumber}`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}

                <button
                  type="button"
                  className="careers-page-btn"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next careers page"
                >
                  Next &rarr;
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CareersPage;
