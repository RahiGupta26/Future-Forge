import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Faq.css';

const FAQ_ITEMS = [
  {
    question: 'Are the career simulations really free to explore?',
    answer: 'Yes. All 14 career tracks — including AI Engineer, Machine Learning, Web/Frontend/Backend, Data Analyst, Video Editing, and Vibe Coding — are completely free to simulate with roadmaps, salary growth, and daily routines.'
  },
  {
    question: 'How accurate are the Indian Rupee (₹) salary trajectories?',
    answer: 'Our salary benchmarks are modeled on typical Indian tech bands across service companies, startups, and product giants from Fresher through 10+ years of experience, updated to reflect modern roles.'
  },
  {
    question: 'What does the Resume Analyzer actually check?',
    answer: 'Paste your resume or connect a GitHub username to benchmark your skills against any selected career track, highlight missing core competencies, and receive targeted recommendations.'
  },
  {
    question: 'Can I switch between monthly and yearly pricing later?',
    answer: 'Yes. You can start on the ₹0 Starter tier right away, explore every simulator tab, and upgrade or switch billing intervals whenever you need unlimited AI Mentor guidance.'
  }
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div>
          <span className="neo-eyebrow">FAQ</span>
          <h2 className="faq-intro-title">
            Got questions? We&rsquo;ve got <span className="neo-highlight">answers</span>.
          </h2>
          <p className="faq-intro-desc">
            Everything you need to know about our career simulator, Indian salary benchmarks, and AI mentor.
          </p>
          <Link to="/mentor" className="faq-support-btn bs-arrow-slide">
            <span>Ask AI Mentor</span>
            <span className="bs-arrow-slide-target">↗</span>
          </Link>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`faq-card ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-toggle-box" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
