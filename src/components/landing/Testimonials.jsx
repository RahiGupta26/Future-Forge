import { useState, useEffect } from 'react';
import { testimonials } from '../../data/careerData';
import { getInitials } from '../../utils/userUtils';
import '../../styles/Testimonials.css';

const SIDE_TESTIMONIALS = {
  left: {
    name: 'Karman Hari',
    role: 'Staff Engineer at Stripe',
    initials: 'KH',
    variant: 'gold',
    text: 'The salary progression charts and system design skill roadmap helped me benchmark my L5 transition with zero guesswork.'
  },
  right: {
    name: 'Nav Dhiman',
    role: 'Cloud Lead at Microsoft',
    initials: 'ND',
    variant: 'rose',
    text: 'I used the daily routine simulator and resume keyword analyzer before switching into cloud architecture. Saved months of trial and error.'
  }
};

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[activeIndex];
  const centerInitials = currentTestimonial.initials || getInitials(currentTestimonial.name);
  const centerAvatarVariant = activeIndex % 2 === 0 ? 'rose' : 'gold';

  return (
    <section className="testimonials">
      <div className="container testimonials-header">
        <div style={{ marginBottom: '16px' }}>
          <span className="neo-eyebrow">Wall of Love</span>
        </div>
        <h2 className="section-title">
          What Our <span className="neo-highlight">Users</span> Say
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 0 }}>
          Join thousands of students and professionals who forged their career paths with us.
        </p>
      </div>

      <div className="testimonials-stage">
        {/* Left Scroll-Moving Comment Card */}
        <aside className="testimonial-side-col">
          <div className="testimonial-side-sticky">
            <article className="testimonial-side-card">
              <div className="testimonial-stars" style={{ marginBottom: '12px' }} aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="testimonial-side-text">&ldquo;{SIDE_TESTIMONIALS.left.text}&rdquo;</p>
              <div className="testimonial-side-footer">
                <div className={`testimonial-avatar testimonial-avatar--${SIDE_TESTIMONIALS.left.variant}`}>
                  {SIDE_TESTIMONIALS.left.initials}
                </div>
                <div>
                  <h4 className="testimonial-name">{SIDE_TESTIMONIALS.left.name}</h4>
                  <p className="testimonial-role">{SIDE_TESTIMONIALS.left.role}</p>
                </div>
              </div>
            </article>
          </div>
        </aside>

        {/* Center Carousel Column */}
        <div className="testimonials-center-col">
          <div className="testimonials-carousel">
            <div className="testimonial-card" key={activeIndex}>
              <span className="testimonial-quote-mark" aria-hidden="true">&ldquo;</span>
              <p className="testimonial-text">{currentTestimonial.text}</p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className={`testimonial-avatar testimonial-avatar--${centerAvatarVariant}`}>
                    {centerInitials}
                  </div>
                  <div>
                    <h4 className="testimonial-name">{currentTestimonial.name}</h4>
                    <p className="testimonial-role">{currentTestimonial.role}</p>
                  </div>
                </div>
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
              </div>
            </div>

            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Scroll-Moving Comment Card */}
        <aside className="testimonial-side-col">
          <div className="testimonial-side-sticky">
            <article className="testimonial-side-card">
              <div className="testimonial-stars" style={{ marginBottom: '12px' }} aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className="testimonial-side-text">&ldquo;{SIDE_TESTIMONIALS.right.text}&rdquo;</p>
              <div className="testimonial-side-footer">
                <div className={`testimonial-avatar testimonial-avatar--${SIDE_TESTIMONIALS.right.variant}`}>
                  {SIDE_TESTIMONIALS.right.initials}
                </div>
                <div>
                  <h4 className="testimonial-name">{SIDE_TESTIMONIALS.right.name}</h4>
                  <p className="testimonial-role">{SIDE_TESTIMONIALS.right.role}</p>
                </div>
              </div>
            </article>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Testimonials;
