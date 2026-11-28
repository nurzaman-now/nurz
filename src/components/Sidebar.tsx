"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { assetPath } from "@/lib/paths";

const NAV_ITEMS = [
  { href: "/#hero", hash: "#hero", label: "Beranda", icon: "bx bx-home" },
  { href: "/#about", hash: "#about", label: "Tentang", icon: "bx bx-user" },
  {
    href: "/#skills",
    hash: "#skills",
    label: "Keahlian",
    icon: "bx bx-code-alt",
  },
  {
    href: "/#resume",
    hash: "#resume",
    label: "Resume",
    icon: "bx bx-file-blank",
  },
  {
    href: "/#portfolio",
    hash: "#portfolio",
    label: "Portofolio",
    icon: "bx bx-book-content",
  },
  {
    href: "/#contact",
    hash: "#contact",
    label: "Kontak",
    icon: "bx bx-envelope",
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const isPortfolioDetail = pathname.startsWith("/portfolio");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#hero");

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("mobile-nav-active");
    } else {
      document.body.classList.remove("mobile-nav-active");
    }
    return () => {
      document.body.classList.remove("mobile-nav-active");
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (isPortfolioDetail) {
      setActiveHash("#portfolio");
      return;
    }

    const onScroll = () => {
      const position = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector<HTMLElement>(item.hash);
        if (!el) continue;
        if (
          position >= el.offsetTop &&
          position <= el.offsetTop + el.offsetHeight
        ) {
          setActiveHash(item.hash);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isPortfolioDetail]);

  return (
    <>
      <button
        type="button"
        className={`bi ${mobileOpen ? "bi-x" : "bi-list"} mobile-nav-toggle d-xl-none`}
        aria-label="Buka atau tutup menu navigasi"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((prev) => !prev)}
      />

      <header id="header">
        <div className="d-flex flex-column">
          <div className="profile">
            <img
              src={assetPath("/assets/img/logo.jpg")}
              alt={`Logo ${PROFILE.name}`}
              className="img-fluid rounded-circle"
            />
            <h1 className="text-light">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                {PROFILE.name}
              </Link>
            </h1>
            <div className="social-links mt-3 text-center">
              <a
                href={PROFILE.githubUrl}
                className="github"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub ${PROFILE.name}`}
              >
                <i className="bx bxl-github" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                className="linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn ${PROFILE.name}`}
              >
                <i className="bx bxl-linkedin" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="email"
                aria-label={`Email ${PROFILE.name}`}
              >
                <i className="bx bx-envelope" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                className="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${PROFILE.name}`}
              >
                <i className="bx bxl-whatsapp" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav id="navbar" className="nav-menu navbar" aria-label="Navigasi utama">
            <ul>
              {NAV_ITEMS.map((item) => {
                const isActive = activeHash === item.hash;
                return (
                  <li key={item.hash}>
                    <Link
                      href={item.href}
                      className={`nav-link${isActive ? " active" : ""}`}
                      onClick={() => {
                        setActiveHash(item.hash);
                        setMobileOpen(false);
                      }}
                    >
                      <i className={item.icon} aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
