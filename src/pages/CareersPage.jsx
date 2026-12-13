import { useState, useMemo } from 'react';
import { careerData } from '../data/careerData';
import CareerCard from '../components/careers/CareerCard';
import { SearchIcon } from '../components/common/NeoIcons';
import '../styles/CareerSelection.css';

function CareersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  return (
    <div className="careers-page neo-grid-bg" style={{ paddingTop: 'calc(var(--navbar-height) + 40px)', paddingBottom: '88px', minHeight: '85vh' }}>
      <div className="container">
        {/* Header */}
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

        {/* Search and Filter Controls */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          alignItems: 'center',
          marginBottom: '40px'
        }}>
          {/* Search Bar */}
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
              onChange={(e) => setSearchTerm(e.target.value)}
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
                onClick={() => setSearchTerm('')}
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

          {/* Filter Chips */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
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
        <div style={{
          marginBottom: '24px',
          color: 'var(--text-secondary)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.98rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em'
        }}>
          Showing <strong>{filteredCareers.length}</strong> of {careerData.length} careers
        </div>

        {/* Careers Grid */}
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
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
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
          <div className="career-grid" style={{ padding: 0 }}>
            {filteredCareers.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CareersPage;
