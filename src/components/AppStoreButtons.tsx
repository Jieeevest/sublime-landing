"use client";

import { useI18n } from "@/i18n";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.id.strovia_mobile";

interface AppStoreButtonsProps {
  className?: string;
}

export default function AppStoreButtons({
  className = "",
}: AppStoreButtonsProps) {
  const { t } = useI18n();

  const basePill =
    "inline-flex items-center justify-center gap-1.5 rounded-[99px] h-[40px] px-3 text-[13px] font-medium transition-all whitespace-nowrap";

  return (
    <div className={`flex flex-row items-center gap-2 ${className}`}>
      {/* Google Play */}
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${basePill} bg-white border border-[#E1E1E1] text-[#1F1F1F] hover:border-[#3197A5] hover:text-[#3197A5] hover:scale-105 hover:shadow-[0_10px_15px_-3px_rgba(49,151,165,0.15)]`}
        style={{ fontFamily: "'PP Neue Montreal', sans-serif" }}
        aria-label="Get it on Google Play"
      >
        <svg
          width="16"
          height="18"
          viewBox="0 0 512 512"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
        </svg>
        Google Play
      </a>

      {/* App Store - coming soon */}
      <button
        type="button"
        disabled
        className={`${basePill} bg-white border border-[#E1E1E1] text-[#8E8E8E] cursor-not-allowed opacity-80`}
        style={{ fontFamily: "'PP Neue Montreal', sans-serif" }}
        aria-label={`App Store — ${t("store_coming_soon")}`}
        title={t("store_coming_soon")}
      >
        <svg
          width="14"
          height="16"
          viewBox="0 0 384 512"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM277.4 93.8C295.4 74.1 303.8 52 302.1 29.7c-23.9 1.2-50.3 15.7-69.4 36.4-18.8 20.3-29.1 44.6-27 72.1 25.7 2 52.7-12.5 71.7-44.4z" />
        </svg>
        App Store
        <span className="ml-1 rounded-full bg-[#FFF3DF] px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide text-[#B45309]">
          {t("store_coming_soon")}
        </span>
      </button>
    </div>
  );
}
