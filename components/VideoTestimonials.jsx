export default function VideoTestimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="wrap">
        <div className="section-head center">
          <span className="eyebrow">Student Stories</span>
          <h2>Video Testimonials</h2>
          <p>We’re Here to Help You Begin</p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <video
              controls
              playsInline
              preload="metadata"
              style={{
                width: '100%',
                maxWidth: '230px',
                aspectRatio: '9 / 16',
                objectFit: 'cover',
                display: 'block',
                margin: '0 auto 14px',
                borderRadius: '12px',
                backgroundColor: '#000',
              }}
            >
              <source src="/videos/testimonial-01.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <h4>CIATN Graduate Experiences</h4>
            <p>Hear directly from certified clinical cosmetologists and trichology graduates about their learning journey.</p>
            <span className="badge-tag">Student Testimonial</span>
          </div>

          <div className="testimonial-card">
            <video
              controls
              playsInline
              preload="metadata"
              style={{
                width: '100%',
                maxWidth: '230px',
                aspectRatio: '9 / 16',
                objectFit: 'cover',
                display: 'block',
                margin: '0 auto 14px',
                borderRadius: '12px',
                backgroundColor: '#000',
              }}
            >
              <source src="/videos/testimonial-02.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <h4>Hands-on Clinical Training</h4>
            <p>Watch live clinical demonstration highlights and student hands-on practice sessions supervised by Dr. Akshaya Jain.</p>
            <span className="badge-tag">Clinical Practice</span>
          </div>
        </div>
      </div>
    </section>
  );
}
