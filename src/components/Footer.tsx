"use client";

import Link from "next/link";
import NextImage from "next/image";
import { useI18n } from "@/i18n";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  const copyright = t("footer_copyright").replace("{year}", String(year));

  return (
    <footer
      className="relative w-full flex flex-col md:flex-row md:justify-between md:items-center items-center gap-5 md:gap-6"
      style={{
        boxSizing: "border-box",
        padding: "24px 20px",
        minHeight: "96px",
        background: "#1a4152",
        borderTop: "1px solid rgba(255, 255, 255, 0.2)",
        zIndex: 9,
      }}
    >
      {/* Logo */}
      <div className="md:ml-5 shrink-0" style={{ width: 141, height: 28 }}>
        <NextImage
          src="/strovia-logo-white.png"
          alt="Strovia Logo"
          width={141}
          height={28}
          className="object-contain"
        />
      </div>

      {/* Legal Links + Copyright */}
      <div className="flex flex-col items-center gap-2 md:flex-row md:gap-6 text-center md:text-left">
        <nav className="flex items-center gap-6">
          <Link
            href="/privacy-policy"
            className="text-sm text-white/80 hover:text-white transition-colors"
          >
            {t("footer_privacy_policy")}
          </Link>
        </nav>
        <span className="text-xs text-white/60">{copyright}</span>
      </div>

      {/* Social Media */}
      <div
        className="flex flex-row items-center md:mr-5 shrink-0"
        style={{
          boxSizing: "border-box",
          padding: "12px 24px",
          gap: "24px",
          height: "48px",
          background: "rgba(31, 31, 31, 0.8)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(17px)",
          borderRadius: "70px",
        }}
      >
        {/* Telegram Icon */}
        <a
          href="#"
          aria-label="Telegram"
          className="flex flex-row items-center hover:opacity-80 transition-opacity"
          style={{
            padding: "0px",
            gap: "6px",
            width: "24px",
            height: "24px",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"
              fill="#FFFFFF"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}
