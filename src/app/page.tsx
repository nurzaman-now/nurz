import Hero from "@/components/Hero";
import PortfolioSection from "@/components/PortfolioSection";
import { EXPERIENCES, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="main">
        {/* Tentang */}
        <section id="about" className="about">
          <div className="container">
            <div className="section-title">
              <h2>Tentang</h2>
              <p>
                Saya adalah Full Stack Developer dengan pengalaman lebih dari 2
                tahun yang kuat di bidang back-end dan database. Saat ini saya
                merancang arsitektur Sistem Informasi Manajemen Rumah Sakit
                (SIMRS) yang digunakan di rumah sakit menggunakan stack Laravel,
                Angular, PostgreSQL, dan MongoDB, serta berhasil mengoptimasi
                performa query dari 500 ms menjadi 50 ms. Dalam pengembangan
                sehari-hari, saya terbiasa menerapkan autentikasi JWT, otorisasi
                RBAC, automated testing, dan code review untuk menjaga kualitas
                kode. Selain itu, saya pernah meraih Juara 1 nasional Innovation
                Hacks Indonesia 2023 (GDSC) lewat G-MOOC 4D, platform
                pembelajaran inklusif bagi pengguna tunanetra.
              </p>
            </div>

            <div className="row align-items-center">
              <div className="col-lg-3 text-center">
                <img
                  src={assetPath("/assets/img/portrait.png")}
                  width={240}
                  height={320}
                  className="img-fluid rounded mx-auto d-block"
                  style={{
                    width: "100%",
                    maxWidth: "240px",
                    aspectRatio: "3 / 4",
                    objectFit: "cover",
                  }}
                  alt={`Foto ${PROFILE.name}`}
                />
              </div>
              <div className="col-lg-9 pt-4 pt-lg-0 content">
                <h3>{PROFILE.role}</h3>
                <p className="mb-4">
                  Berfokus pada pembangunan API yang andal, efisiensi query
                  database, serta arsitektur sistem yang aman dan mudah
                  dipelihara.
                </p>
                <div className="row">
                  <div className="col-lg-6">
                    <ul>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>Posisi:</strong>
                        <span>{PROFILE.role}</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>Lokasi:</strong>
                        <span>{PROFILE.location}</span>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>WhatsApp:</strong>
                        <a
                          href={PROFILE.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {PROFILE.whatsappDisplay}
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6">
                    <ul>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>Email:</strong>
                        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>GitHub:</strong>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {PROFILE.githubDisplay}
                        </a>
                      </li>
                      <li>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                        <strong>LinkedIn:</strong>
                        <a
                          href={PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {PROFILE.linkedinDisplay}
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keahlian */}
        <section id="skills" className="skills section-bg">
          <div className="container">
            <div className="section-title">
              <h2>Keahlian</h2>
              <p>
                Teknologi, alat pengembangan, dan praktik rekayasa perangkat
                lunak yang saya gunakan dalam membangun aplikasi produksi.
              </p>
            </div>

            <div className="row g-4 skills-content">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="col-lg-4 col-md-6">
                  <div className="skill-group-card">
                    <h3>
                      <i className={group.iconClass} aria-hidden="true" />{" "}
                      {group.title}
                    </h3>
                    <ul className="skill-badges">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="resume">
          <div className="container">
            <div className="section-title">
              <h2>Resume</h2>
            </div>

            <div className="row">
              <div className="col-lg-6">
                <h3 className="resume-title">Pendidikan</h3>
                <div className="resume-item">
                  <h4>Universitas Amikom Purwokerto</h4>
                  <h5>2020 - 2024</h5>
                  <p>
                    <em>Sarjana Komputer (S.Kom), Informatika</em>
                  </p>
                  <p>IPK: 3,82</p>
                </div>

                <h3 className="resume-title">Penghargaan</h3>
                <div className="resume-item">
                  <h4>Juara 1 Tingkat Nasional — Innovation Hacks Indonesia</h4>
                  <h5>2023</h5>
                  <p>
                    <em>Google Developer Student Clubs (GDSC)</em>
                  </p>
                  <p>
                    Meraih peringkat pertama tingkat nasional melalui
                    pengembangan G-MOOC 4D, platform pembelajaran inklusif bagi
                    pengguna tunanetra.
                  </p>
                </div>
              </div>

              <div className="col-lg-6">
                <h3 className="resume-title">Pengalaman</h3>
                {EXPERIENCES.map((exp) => (
                  <div key={`${exp.company}-${exp.period}`} className="resume-item">
                    <h4>{exp.role}</h4>
                    <h5>{exp.period}</h5>
                    <p>
                      <em>{exp.company}</em>
                    </p>
                    <ul>
                      {exp.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Portofolio */}
        <PortfolioSection />

        {/* Kontak */}
        <section id="contact" className="contact">
          <div className="container">
            <div className="section-title">
              <h2>Kontak</h2>
              <p>
                Terbuka untuk diskusi proyek, kolaborasi teknis, maupun peluang
                kerja sebagai Full Stack atau Back-End Developer.
              </p>
            </div>

            <div className="row">
              <div className="col-lg-12 d-flex align-items-stretch">
                <div className="info">
                  <div className="contact-grid">
                    <div className="contact-item">
                      <i className="bi bi-geo-alt" aria-hidden="true" />
                      <div>
                        <h4>Lokasi</h4>
                        <p>{PROFILE.location}</p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <i className="bi bi-envelope" aria-hidden="true" />
                      <div>
                        <h4>Email</h4>
                        <p>
                          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                        </p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <i className="bi bi-whatsapp" aria-hidden="true" />
                      <div>
                        <h4>WhatsApp</h4>
                        <p>
                          <a
                            href={PROFILE.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {PROFILE.whatsappDisplay}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <i className="bi bi-github" aria-hidden="true" />
                      <div>
                        <h4>GitHub</h4>
                        <p>
                          <a
                            href={PROFILE.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {PROFILE.githubUrl}
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <i className="bi bi-linkedin" aria-hidden="true" />
                      <div>
                        <h4>LinkedIn</h4>
                        <p>
                          <a
                            href={PROFILE.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {PROFILE.linkedinUrl}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-top">
                    <a
                      href={assetPath(PROFILE.cvPath)}
                      className="btn-cv"
                      download="Iman_Nurjaman_CV.pdf"
                    >
                      <i className="bi bi-download" aria-hidden="true" />
                      Unduh CV (PDF)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
