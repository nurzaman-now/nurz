"use client";

import { useState } from "react";
import type { ProjectImage } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

export default function ProjectGallery({
  images,
  projectName,
}: {
  images: ProjectImage[];
  projectName: string;
}) {
  const [index, setIndex] = useState(0);
  const active = images[index] || images[0];

  if (!active) return null;

  return (
    <div className="portfolio-details-slider">
      <div className="gallery-stage">
        {active.src ? (
          <img
            src={assetPath(active.src)}
            alt={active.alt || projectName}
            className="img-fluid rounded shadow-sm"
          />
        ) : (
          <div
            className="portfolio-placeholder rounded"
            style={{ minHeight: "360px" }}
          >
            <i className="bx bx-image" aria-hidden="true" />
            <span>{active.placeholderText || active.alt}</span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-controls mt-3 d-flex align-items-center justify-content-between">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() =>
              setIndex((prev) => (prev - 1 + images.length) % images.length)
            }
            aria-label="Gambar sebelumnya"
          >
            &larr; Sebelumnya
          </button>
          <div className="gallery-dots" role="tablist" aria-label="Pilih gambar">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Gambar ${i + 1}`}
                className={`gallery-dot${i === index ? " active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setIndex((prev) => (prev + 1) % images.length)}
            aria-label="Gambar berikutnya"
          >
            Berikutnya &rarr;
          </button>
        </div>
      )}
    </div>
  );
}
