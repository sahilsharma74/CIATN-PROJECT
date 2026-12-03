import { ContextualText } from '@/components/links/ContextualLinks';

export default function Pgdcc() {
  return (
    <section id="pgdcc">
      <div className="wrap pgdcc">
        <div className="pgdcc-copy">
          <span className="eyebrow">India&apos;s best PGDCC</span>
          <h2>Post Graduate Diploma in Clinical Cosmetology</h2>
          <p>
            <ContextualText text="Clinical cosmetology sits at the intersection of dermatological science, laser technology and anti-aging medicine. The PGDCC is CIATN's flagship program — a structured, skill-oriented course that trains you to deliver safe, ethical and effective cosmetic treatments." />
          </p>
          <p>
            Graduates leave equipped for independent practice, an additional income stream, or a specialised role inside
            an aesthetic clinic, dermatology centre, medical spa or wellness centre.
          </p>
          <div className="pgdcc-facts">
            <div>
              <b>3 weeks</b>
              <span>Campus duration</span>
            </div>
            <div>
              <b>6 months</b>
              <span>Online duration</span>
            </div>
            <div>
              <b>100%</b>
              <span>Virtual access option</span>
            </div>
          </div>
        </div>

        <div className="mode-cols">
          <div className="mode-col">
            <h4>Campus classes</h4>
            <ul>
              <li>
                <b>Expert faculty</b>Taught directly by practising doctors
              </li>
              <li>
                <b>Personalised training</b>Small-batch, hands-on experience
              </li>
              <li>
                <b>State-of-the-art equipment</b>Live access to clinical devices
              </li>
              <li>
                <b>Industry-relevant curriculum</b>Updated subjects &amp; research
              </li>
            </ul>
          </div>
          <div className="mode-col">
            <h4>Online classes</h4>
            <ul>
              <li>
                <b>Full digital access</b>Attend from anywhere
              </li>
              <li>
                <b>Cloud material</b>Available anytime, anywhere
              </li>
              <li>
                <b>Your own account</b>Private and secure
              </li>
              <li>
                <b>Lifetime access</b>Study material yours to keep
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
