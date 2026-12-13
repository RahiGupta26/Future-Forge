import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { careerData } from '../data/careerData';
import AIMentor from '../components/mentor/AIMentor';

function MentorPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const careerParam = searchParams.get('career');

  const [selectedCareerId, setSelectedCareerId] = useState(careerParam || 'general');

  const currentCareer = selectedCareerId === 'general'
    ? null
    : careerData.find(c => c.id === selectedCareerId) || null;

  const handleCareerChange = (e) => {
    const newId = e.target.value;
    setSelectedCareerId(newId);
    if (newId === 'general') {
      setSearchParams({});
    } else {
      setSearchParams({ career: newId });
    }
  };

  return (
    <div className="mentor-page neo-grid-bg" style={{ paddingTop: 'calc(var(--navbar-height) + 40px)', paddingBottom: '88px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="neo-eyebrow">
            AI Career Advisor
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
            Your Personal <span className="neo-highlight-rose">Career Mentor</span>
          </h1>
          <p style={{ fontSize: '1.22rem', color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto 24px auto' }}>
            Get instant answers to roadmap questions, interview hurdles, and daily work expectations.
          </p>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'var(--bg-secondary)',
            border: '2px solid var(--border-color)',
            padding: '8px 16px',
            borderRadius: '4px',
            boxShadow: 'var(--shadow-md)'
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.94rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-secondary)', fontWeight: 700 }}>
              Specialization Mode:
            </span>
            <select
              value={selectedCareerId}
              onChange={handleCareerChange}
              style={{
                background: 'var(--accent-secondary)',
                color: '#141210',
                border: '2px solid #000000',
                borderRadius: '0px',
                padding: '6px 12px',
                fontFamily: 'var(--font-display)',
                fontSize: '1.06rem',
                fontWeight: 700,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="general">🌐 General Tech Careers</option>
              {careerData.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <AIMentor career={currentCareer} />
      </div>
    </div>
  );
}

export default MentorPage;
