"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/motion-preferences";
import type { siteData } from "@/data/site-data";

type Project = (typeof siteData)["featuredProjects"][number];

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !cardRef.current || !innerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(innerRef.current, {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, cardRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <article className="opal-project" ref={cardRef}>
      <div className="opal-project-copy">
        <span className="panel-index">0{index + 1}</span>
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
        <div className="opal-project-media">
          <div className="opal-project-media-inner" ref={innerRef}>
            <Image
              alt={project.name}
              className="opal-project-image"
              fill
              sizes="(max-width: 980px) 100vw, 50vw"
              src={project.image}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
