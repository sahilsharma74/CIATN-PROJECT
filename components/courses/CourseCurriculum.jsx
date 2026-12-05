import { ContextualText } from '@/components/links/ContextualLinks';

export default function CourseCurriculum({ course }) {
  const hasContent =
    course.eligibility ||
    (course.objectives && course.objectives.length > 0) ||
    (course.curriculumModules && course.curriculumModules.length > 0) ||
    (course.learningMethodology && course.learningMethodology.length > 0);

  if (!hasContent) return null;

  const currentPath = `/courses/${course.slug}`;

  return (
    <section className="course-curriculum-section">
      <div className="wrap">
        {course.eligibility && (
          <div className="curriculum-block">
            <span className="eyebrow">ELIGIBILITY</span>
            <h2>Who Should Enroll</h2>
            <p className="curriculum-lead">
              <ContextualText text={course.eligibility} currentPath={currentPath} />
            </p>
          </div>
        )}

        {course.objectives && course.objectives.length > 0 && (
          <div className="curriculum-block">
            <span className="eyebrow">PROGRAMME OBJECTIVES</span>
            <h2>What This Programme Achieves</h2>
            <div className="learnings-grid">
              {course.objectives.map((obj, idx) => (
                <div className="learning-card" key={idx}>
                  <div className="learning-number">0{idx + 1}</div>
                  <h3 className="curriculum-card-title">{obj.title}</h3>
                  <p className="learning-text">
                    <ContextualText text={obj.detail} currentPath={currentPath} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {course.curriculumModules && course.curriculumModules.length > 0 && (
          <div className="curriculum-block">
            <span className="eyebrow">DETAILED CURRICULUM</span>
            <h2>Modules &amp; Topics Covered</h2>
            <div className="curriculum-modules-grid">
              {course.curriculumModules.map((mod, idx) => (
                <div className="curriculum-module-card" key={idx}>
                  <h3>{mod.title}</h3>
                  <ul>
                    {mod.topics.map((topic, tIdx) => (
                      <li key={tIdx}>
                        <ContextualText text={topic} currentPath={currentPath} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {course.learningMethodology && course.learningMethodology.length > 0 && (
          <div className="curriculum-block">
            <span className="eyebrow">LEARNING METHODOLOGY</span>
            <h2>Theoretical &amp; Practical Training</h2>
            <div className="learnings-grid">
              {course.learningMethodology.map((item, idx) => (
                <div className="learning-card" key={idx}>
                  <h3 className="curriculum-card-title">{item.title}</h3>
                  <p className="learning-text">
                    <ContextualText text={item.detail} currentPath={currentPath} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
