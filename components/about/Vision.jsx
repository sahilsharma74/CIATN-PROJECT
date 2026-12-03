import { aboutVisionData } from '@/data/about';
import { ContextualText } from '@/components/links/ContextualLinks';

export default function Vision() {
  return (
    <section className="about-vision-section" id="vision">
      <div className="wrap">
        <div className="vision-card">
          <span className="eyebrow">{aboutVisionData.eyebrow}</span>
          <h2>{aboutVisionData.heading}</h2>
          <p className="vision-body"><ContextualText text={aboutVisionData.body} currentPath="/about" /></p>
        </div>
      </div>
    </section>
  );
}
