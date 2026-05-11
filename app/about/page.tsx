import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export default function AboutPage() {
  return (
    <Reveal className="page-section" threshold={0.08}>
      <SectionHeading
        eyebrow="Who I Am"
        title="Designing experiences that users remember"
        description="I specialize in building fast, scalable mobile and web applications with clean architecture and thoughtful UI."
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
          eyebrow="Expertise"
          title="Built with modern technologies"
          description="From frontend architecture to mobile development, these are the tools behind my work."
        />

        <div className="skills-table-wrapper">
          {/* Frontend */}
          <Reveal delay={60}>
            <div className="skills-table glass-panel lift-card">
              <div className="skills-header">
                <span className="skills-label">Frontend</span>
                <h3>Crafting seamless user experiences</h3>
                <p>
                  Building responsive, scalable, and high-performance interfaces
                  using modern frontend technologies.
                </p>
              </div>

              <div className="skills-grid">
                {siteData.about.skillsFrontend.map((skill, index) => (
                  <div className="skill-pill" key={skill}>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Backend */}
          <Reveal delay={120}>
            <div className="skills-table glass-panel lift-card">
              <div className="skills-header">
                <span className="skills-label">Backend</span>
                <h3>Powering applications behind the scenes</h3>
                <p>
                  Designing reliable APIs, scalable systems, and efficient
                  backend architectures for modern products.
                </p>
              </div>

              <div className="skills-grid">
                {siteData.about.skillsBackend.map((skill, index) => (
                  <div className="skill-pill" key={skill}>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          
        </div>
      </Reveal>
    </Reveal>
  );
}
