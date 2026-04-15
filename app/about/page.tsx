import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export default function AboutPage() {
  return (
    <Reveal className="page-section" threshold={0.08}>
      <SectionHeading
        eyebrow="About"
        title="Your background, approach, and professional edge"
        description="This page is structured to translate your resume into a more human, story-driven format."
      />

      <div className="about-layout">
        <Reveal delay={40}>
          <article className="glass-panel lift-card">
            <h3>Profile Snapshot</h3>
            <p>{siteData.about.summary}</p>
            <div className="timeline-list">
              <div>
                <strong>Education</strong>
                <p>
                  {siteData.education.title} • {siteData.education.institution}
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <article className="glass-panel lift-card">
            <h3>Experience Focus</h3>
            <div className="timeline-list">
              {siteData.about.experience.map((item) => (
                <div key={item.role}>
                  <strong>{item.role}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>
      </div>

      <Reveal className="content-section" delay={40}>
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills and technologies"
          description="These can be tuned directly from your resume once you send it."
        />
        <div className="card-grid compact-grid">
          {siteData.about.skills.map((skill, index) => (
            <Reveal className="reveal-card" key={skill} delay={index * 40} threshold={0.08}>
              <div className="feature-card compact-card lift-card">
                <span>{skill}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal className="content-section" delay={80}>
        <SectionHeading
          eyebrow="Continuous Learning"
          title="Growing across backend, systems, and AI workflows"
          description="Your resume also shows ongoing learning beyond frontend delivery, which adds a strong edge to your profile."
        />
        <div className="card-grid">
          {[
            "Node.js, MongoDB, and Express.js",
            "Advanced React Native performance",
            "System design for frontend engineers"
          ].map((item, index) => (
            <Reveal key={item} delay={index * 90} threshold={0.12}>
              <article className="feature-card lift-card">
                <span className="card-tag">Learning Focus</span>
                <h3>{item}</h3>
                <p>
                  This section can be expanded later with certifications, case studies,
                  or deeper technical write-ups.
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </Reveal>
  );
}
