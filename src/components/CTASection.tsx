"use client";

import NextImage from "next/image";
import { useI18n } from "@/i18n";
import AppStoreButtons from "./AppStoreButtons";

export default function CTASection() {
  const { t } = useI18n();
  return (
    <section
      className="relative flex flex-col justify-center items-center overflow-hidden w-full px-4 py-16 sm:py-20 md:py-24 lg:py-0"
      style={{
        margin: "0px",
        gap: "32px",
        maxWidth: "100vw",
        minHeight: "clamp(420px, 70vw, 696px)",
        background: "#023347",
        boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
        isolation: "isolate",
      }}
    >
      {/* Background Wave */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          left: "0",
          top: "0",
          opacity: 0.5,
          zIndex: 0,
        }}
      >
        <NextImage
          src="/audio-wave.png"
          alt="Background Wave"
          fill
          className="object-cover"
          style={{ objectPosition: "center" }}
        />
      </div>

      {/* Glassmorphism Card */}
      <div
        className="flex flex-col justify-center items-center rounded-2xl relative w-full"
        style={{
          padding: "clamp(32px, 6vw, 48px) clamp(16px, 4vw, 40px)",
          gap: "24px",
          maxWidth: "940px",
          minHeight: "clamp(260px, 50vw, 354px)",
          background: "rgba(31, 31, 31, 0.4)",
          backdropFilter: "blur(37px)",
          borderRadius: "16px",
          zIndex: 1,
        }}
      >
        {/* Text Group */}
        <div
          className="flex flex-col items-center w-full"
          style={{
            padding: "0px",
            gap: "16px",
            maxWidth: "860px",
          }}
        >
          {/* Heading */}
          <h2
            className="font-bold text-center"
            style={{
              fontFamily: "'PP Neue Montreal', sans-serif",
              fontSize: "clamp(24px, 5.5vw, 48px)",
              lineHeight: 1.25,
              background:
                "linear-gradient(90deg, #55BDC0 0%, rgba(85, 189, 192, 0) 100%), #F5F9FA",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent", // Fallback
              alignSelf: "stretch",
            }}
          >
            {t("cta_heading")}
          </h2>

          {/* Subtitle */}
          {/* <p
            className="font-normal text-center"
            style={{
              fontFamily: "'PP Neue Montreal', sans-serif",
              fontSize: "16px",
              lineHeight: "24px",
              color: "#FFFFFF",
              opacity: 0.72,
              alignSelf: "stretch",
            }}
          >
            Audio pilihan yang dirancang untuk menemani momen sehari-hari,
            membantu menghadirkan ketenangan, fokus, dan keseimbangan.
          </p> */}
        </div>

        {/* Buttons */}
        <div
          className="flex flex-row items-center flex-wrap justify-center"
          style={{
            padding: "0px",
            gap: "16px",
          }}
        >
          {/* Primary Button */}
          <button
            className="flex flex-row justify-center items-center rounded-[99px]"
            style={{
              padding: "8px 12px",
              gap: "4px",
              minWidth: "120px",
              height: "40px",
              background: "#3197A5",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 10px 15px -3px rgba(49, 151, 165, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span
              className="font-normal text-center"
              style={{
                fontFamily: "'PP Neue Montreal', sans-serif",
                fontSize: "14px",
                lineHeight: "24px",
                color: "#FFFFFF",
              }}
            >
              {t("cta_primary")}
            </span>
          </button>

          <AppStoreButtons />
        </div>
      </div>
    </section>
  );
}
