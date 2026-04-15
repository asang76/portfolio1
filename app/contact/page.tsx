import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export default function ContactPage() {
  return (
    <Reveal className="page-section" threshold={0.08}>
      <SectionHeading
        eyebrow="Contact"
        title="Let’s create something sharp, modern, and memorable"
        description="This page is ready for your real contact details, resume link, and social profiles."
      />

      <div className="contact-layout">
        <Reveal delay={40}>
          <article className="glass-panel lift-card">
            <h3>Reach out</h3>
            <div className="contact-list">
              <p>Email: {siteData.contact.email}</p>
              <p>Phone: {siteData.contact.phone}</p>
              <p>Location: {siteData.contact.location}</p>
            </div>
            <div className="hero-actions">
              <Link className="button button-primary" href={`mailto:${siteData.contact.email}`}>
                Email me
              </Link>
              <a
                className="button button-secondary"
                href={siteData.social.linkedin}
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <article className="glass-panel lift-card">
            <h3>Professional links</h3>
            <div className="timeline-list">
              <div>
                <strong>GitHub</strong>
                <p>{siteData.social.github}</p>
              </div>
              <div>
                <strong>LinkedIn</strong>
                <p>{siteData.social.linkedin}</p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Reveal>
  );
}
