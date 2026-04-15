"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { siteData } from "@/data/site-data";

export function HomePageContent() {
  return (
    <div className="home-page home-page-orbits">
      <div className="site-orb site-orb-1" aria-hidden="true" />
      <div className="site-orb site-orb-2" aria-hidden="true" />
      <div className="site-orb site-orb-3" aria-hidden="true" />
      <div className="site-orb site-orb-4" aria-hidden="true" />
      <div className="site-orb site-orb-5" aria-hidden="true" />

      <section className="opal-hero">
        <div className="opal-hero-copy hero-copy-animated">
          <p className="eyebrow hero-line hero-line-1">{siteData.hero.eyebrow}</p>
          <h1 className="hero-line hero-line-2">{siteData.hero.title}</h1>
          <p className="hero-description hero-line hero-line-3">
            {siteData.hero.description}
          </p>

          <div className="hero-actions hero-line hero-line-4">
            <Link className="button button-primary" href="/contact">
              Start a project
            </Link>
            <Link className="button button-secondary" href="/about">
              About me
            </Link>
          </div>

          <div className="opal-stats hero-line hero-line-5">
            {siteData.hero.stats.map((item) => (
              <div className="opal-stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="opal-sphere-stage" aria-hidden="true">
          <div className="hero-orbit hero-orbit-main" />
          <div className="hero-orbit hero-orbit-secondary" />
          <div className="hero-orbit hero-orbit-tertiary" />
          {/* <div className="opal-sphere-caption">
          
          </div> */}
        </div>
      </section>

      <Reveal className="opal-intro" threshold={0.08}>
        <div className="section-intro">
          <p className="eyebrow">Selected Projects</p>
          <h2>A long-scroll portfolio shaped around product storytelling.</h2>
          <p>
           Showcasing how ideas evolve into impactful, user-focused digital experiences.Every scroll reveals the journey from concept to scalable product.
          </p>
        </div>
      </Reveal>

      <section className="opal-project-ribbon">
        {siteData.featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 70} threshold={0.12}>
            <article className={`opal-project opal-project-${project.visual}`}>
              <div className="opal-project-copy">
                <span className="card-tag">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="showcase-meta">
                  <span>{project.role}</span>
                  <span>{project.accent}</span>
                </div>
                <div className="card-pills">
                  {project.stack.map((item) => (
                    <span className="pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="hero-actions">
                  <a
                    className="button button-secondary"
                    href={project.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Visit website
                  </a>
                </div>
              </div>

              <div className="opal-project-art">
                <div className="opal-browser">
                  <div className="opal-browser-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="opal-browser-screen">
                    <div className="opal-glow opal-glow-a" />
                    <div className="opal-glow opal-glow-b" />
                    <Image
                      alt={project.name}
                      className="opal-project-image"
                      fill
                      sizes="(max-width: 980px) 100vw, 50vw"
                      src={project.image}
                    />
                    <div className="opal-chip opal-chip-a" />
                    <div className="opal-chip opal-chip-b" />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <Reveal className="opal-capabilities" threshold={0.08}>
        <div className="section-intro">
          <p className="eyebrow">How I Work</p>
          <h2>Frontend delivery with structure, speed, and visual clarity.</h2>
        </div>

        <div className="opal-capability-grid">
          {siteData.capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 80} threshold={0.12}>
              <article className="opal-card lift-card">
                <span className="panel-index">0{index + 1}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal className="opal-links-section" threshold={0.08}>
        <div className="section-intro">
          <p className="eyebrow">Live Links</p>
          <h2>Real projects already out in the world.</h2>
        </div>

        <div className="opal-link-grid">
          {siteData.featuredProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 70} threshold={0.12}>
              <a
                className="opal-link-card lift-card"
                href={project.url}
                rel="noreferrer"
                target="_blank"
              >
                <span>{project.category}</span>
                <strong>{project.name}</strong>
                <p>{project.url.replace("https://", "")}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Reveal className="opal-cta" threshold={0.12}>
        <div className="opal-cta-copy">
          <p className="eyebrow">Let&apos;s Build</p>
          <h2>Available for bold websites, fintech products, and polished frontend systems.</h2>
          <p>
            I can take a strong visual reference and turn it into a responsive,
            production-ready experience shaped around real product goals.
          </p>
        </div>

        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">
            Contact me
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
      </Reveal>
    </div>
  );
}
