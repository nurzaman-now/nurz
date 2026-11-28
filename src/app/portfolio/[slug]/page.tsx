import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Proyek Tidak Ditemukan - Iman Nurjaman" };
  }
  return {
    title: `${project.name} - Detail Portofolio Iman Nurjaman`,
    description: project.summary,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main">
      <section id="breadcrumbs" className="breadcrumbs">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <h2>Detail Portofolio</h2>
            <ol>
              <li>
                <Link href="/">Beranda</Link>
              </li>
              <li>{project.name}</li>
            </ol>
          </div>
        </div>
      </section>

      <section id="portfolio-details" className="portfolio-details">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-8">
              <ProjectGallery
                images={project.img}
                projectName={project.name}
              />
            </div>

            <div className="col-lg-4">
              <div className="portfolio-info">
                <h3>{project.name}</h3>
                <ul>
                  <li>
                    <strong>Kategori</strong>: {project.category}
                  </li>
                  <li>
                    <strong>Tanggal Project</strong>: {project.date}
                  </li>
                  <li>
                    <strong>Project URL</strong>:{" "}
                    {project.isPrivate ||
                    project.isPlaceholderUrl ||
                    !project.url ? (
                      <span>{project.url || "-"}</span>
                    ) : (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.url}
                      </a>
                    )}
                  </li>
                </ul>
              </div>

              <div className="portfolio-description">
                <h2>Deskripsi</h2>
                {project.masalah ? (
                  <>
                    <div className="portfolio-description-block">
                      <h3>Masalah</h3>
                      <p>{project.masalah}</p>
                    </div>
                    <div className="portfolio-description-block">
                      <h3>Peran Saya</h3>
                      <p>{project.peran}</p>
                    </div>
                    <div className="portfolio-description-block">
                      <h3>Teknologi</h3>
                      <p>{project.teknologi}</p>
                    </div>
                    <div className="portfolio-description-block">
                      <h3>Hasil</h3>
                      <p>{project.hasil}</p>
                    </div>
                  </>
                ) : (
                  <p>{project.description}</p>
                )}
              </div>

              <div className="mt-3">
                <Link href="/#portfolio" className="btn-cv">
                  <i className="bi bi-arrow-left" aria-hidden="true" /> Kembali
                  ke Portofolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
