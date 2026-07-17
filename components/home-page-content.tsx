"use client";

import Link from "next/link";
import { HeroParticleGridMount } from "@/components/hero-particle-grid-mount";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { siteData } from "@/data/site-data";

export function HomePageContent() {
  return (
    <div className="home-page">
      <section className="opal-hero">
        <HeroParticleGridMount />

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
            <ProjectCard project={project} index={index} />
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
