"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PORTFOLIO_PROJECTS, type ProjectFilterKey } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

const FILTERS: { key: "all" | ProjectFilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "web", label: "Web & Backend" },
  { key: "app", label: "Mobile" },
  { key: "case-study", label: "Studi Kasus" },
];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectFilterKey>(
    "all"
  );
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const visibleProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.filterKey === activeFilter);

  return (
    <section id="portfolio" className="portfolio section-bg">
      <div className="container">
        <div className="section-title">
          <h2>Portofolio</h2>
          <p>
            Pilihan proyek pengembangan web, mobile, backend API, dan studi
            kasus arsitektur sistem yang pernah saya kerjakan.
          </p>
        </div>

        <div className="row">
          <div className="col-lg-12 d-flex justify-content-center">
            <ul id="portfolio-flters" role="tablist" aria-label="Filter proyek">
              {FILTERS.map((f) => (
                <li
                  key={f.key}
                  className={activeFilter === f.key ? "filter-active" : ""}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === f.key}
                    className="filter-btn"
                    onClick={() => setActiveFilter(f.key)}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="row g-4 portfolio-container">
          {visibleProjects.map((project) => {
            const cover = project.img[0];
            const hasImage = Boolean(cover?.src);
            return (
              <div
                key={project.id}
                className="col-lg-4 col-md-6 portfolio-item"
              >
                <div className="portfolio-card">
                  <div className="portfolio-wrap">
                    {hasImage ? (
                      <img
                        src={assetPath(cover.src)}
                        className="img-fluid"
                        alt={cover.alt}
                      />
                    ) : (
                      <div className="portfolio-placeholder">
                        <i
                          className={
                            project.filterKey === "case-study"
                              ? "bx bx-git-branch"
                              : "bx bx-support"
                          }
                          aria-hidden="true"
                        />
                        <span>{cover?.placeholderText || cover?.alt}</span>
                      </div>
                    )}
                    <div className="portfolio-links">
                      {hasImage && (
                        <button
                          type="button"
                          className="portfolio-lightbox-btn"
                          title={project.name}
                          aria-label={`Perbesar gambar ${project.name}`}
                          onClick={() =>
                            setLightbox({
                              src: assetPath(cover.src),
                              title: project.name,
                            })
                          }
                        >
                          <i className="bx bx-plus" aria-hidden="true" />
                        </button>
                      )}
                      <Link
                        href={`/portfolio/${project.slug}`}
                        title={`Lihat Detail ${project.name}`}
                        aria-label={`Lihat detail proyek ${project.name}`}
                      >
                        <i className="bx bx-link" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <div className="portfolio-card-body">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <div className="portfolio-card-meta">
                      <span className="badge-cat">{project.badgeLabel}</span>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="detail-link"
                      >
                        Detail &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {lightbox && (
        <div
          className="portfolio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${lightbox.title}`}
          onClick={() => setLightbox(null)}
        >
          <div
            className="portfolio-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="portfolio-modal-close"
              aria-label="Tutup pratinjau"
              onClick={() => setLightbox(null)}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
            <img src={lightbox.src} alt={lightbox.title} />
            <p className="portfolio-modal-caption">{lightbox.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
