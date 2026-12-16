import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { careerData } from '../data/careerData';
import AIMentor from '../components/mentor/AIMentor';
import NeoSelect from '../components/common/NeoSelect';

function MentorPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const careerParam = searchParams.get('career');

  const selectedCareerId =
    careerParam && careerData.some((c) => c.id === careerParam) ? careerParam : 'general';

  const currentCareer =
    selectedCareerId === 'general'
      ? null
      : careerData.find((c) => c.id === selectedCareerId) || null;

  const specializationOptions = useMemo(
    () => [
      { value: 'general', label: 'General Tech Careers', icon: '🌐' },
      ...careerData.map((c) => ({
        value: c.id,
        label: c.title,
        icon: c.icon
      }))
    ],
    []
  );

  const handleCareerChange = (newId) => {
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

          <NeoSelect
            label="Specialization Mode:"
            ariaLabel="Select AI Career Mentor specialization"
            options={specializationOptions}
            value={selectedCareerId}
            onChange={handleCareerChange}
          />
        </div>

        <AIMentor career={currentCareer} />
      </div>
    </div>
  );
}

export default MentorPage;
