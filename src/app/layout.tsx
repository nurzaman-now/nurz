import type { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import Sidebar from "@/components/Sidebar";
import { PROFILE } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iman Nurjaman - Full Stack Developer",
  description:
    "Portofolio Iman Nurjaman, Full Stack Developer dengan pengalaman lebih dari 2 tahun yang berfokus pada pengembangan back-end Laravel, arsitektur database PostgreSQL dan MongoDB, serta optimasi performa sistem.",
  keywords: [
    "Iman Nurjaman",
    "Full Stack Developer",
    "Back-End Developer",
    "Laravel Developer",
    "PostgreSQL",
    "MongoDB",
    "Angular",
    "SIMRS",
    "Bekasi",
  ],
  openGraph: {
    type: "website",
    title: "Iman Nurjaman - Full Stack Developer",
    description:
      "Full Stack Developer (Laravel, Angular, PostgreSQL, MongoDB) dengan pengalaman merancang arsitektur SIMRS, optimasi query, dan pengembangan aplikasi aksesibel.",
    url: "https://nurzaman-now.github.io/nurz/",
    images: [
      {
        url: "https://nurzaman-now.github.io/nurz/assets/img/profile-img.jpg",
        alt: "Foto profil Iman Nurjaman",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link
          rel="icon"
          type="image/png"
          href={assetPath("/assets/img/favicon.png")}
        />
        <link
          href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i|Raleway:300,300i,400,400i,500,500i,600,600i,700,700i|Poppins:300,300i,400,400i,500,500i,600,600i,700,700i"
          rel="stylesheet"
        />
        <link
          href={assetPath("/assets/vendor/bootstrap/css/bootstrap.min.css")}
          rel="stylesheet"
        />
        <link
          href={assetPath(
            "/assets/vendor/bootstrap-icons/bootstrap-icons.css"
          )}
          rel="stylesheet"
        />
        <link
          href={assetPath("/assets/vendor/boxicons/css/boxicons.min.css")}
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Langsung ke konten utama
        </a>
        <Sidebar />
        {children}
        <footer id="footer">
          <div className="container">
            <div className="copyright">
              &copy; Copyright <strong><span>{PROFILE.name}</span></strong>
            </div>
            <div className="credits">
              Designed by{" "}
              <a
                href="https://bootstrapmade.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                BootstrapMade
              </a>
            </div>
          </div>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
