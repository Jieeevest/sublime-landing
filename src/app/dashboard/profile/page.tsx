"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useGetMeQuery } from "@/redux/api/sublimeApi";
import { useI18n } from "@/i18n";
import PersonalInfoTab from "@/components/dashboard/profile/PersonalInfoTab";
import ReferralTab from "@/components/dashboard/profile/ReferralTab";
import SubscriptionTab from "@/components/dashboard/profile/SubscriptionTab";
import SecurityTab from "@/components/dashboard/profile/SecurityTab";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Suspense } from "react";

const getInitials = (name: string) => {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

const TAB_LABEL_KEYS: Record<string, string> = {
  "Informasi Pribadi": "profile_tab_personal",
  Referral: "profile_tab_referral",
  Berlangganan: "profile_tab_subscription",
  Keamanan: "profile_tab_security",
};

function ProfileContent() {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const currentTab = searchParams.get("tab") || "Informasi Pribadi";
  // We can still use state to avoid flicker or just rely on searchParams direct
  // Using direct searchParams is cleaner for SSOT (Single Source of Truth)
  // Mapping display names to URL safe keys might be better, but user asked for ?tab=Value

  const { data: user, isLoading } = useGetMeQuery(undefined);

  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("tab", tab);
    router.push(`${pathname}?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <DashboardLayout activeItem="Profile">
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3197A5]"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeItem="Profile">
      <div
        className="w-full min-w-0 max-w-[1267px] mx-auto overflow-x-hidden space-y-8 px-4 pb-10 sm:px-10"
        style={{ fontFamily: "'PP Neue Montreal', sans-serif" }}
      >
        {/* Header */}
        <div>
          <h1 className="text-xl font-semibold text-[#5A96A0]">
            {t("profile_title")}
          </h1>
          <p className="mt-1 text-sm text-[#8E8E8E]">
            {t("profile_subtitle")}
          </p>
        </div>

        {/* Profile Banner */}
        <div className="w-full rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100">
          {/* Cover Image */}
          <div className="h-[140px] sm:h-[200px] md:h-[240px] w-full relative bg-[#004B50]">
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] via-transparent to-transparent opacity-80"></div>
            {/* You might want to use a real image here if available */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50 mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(/grainy-gradient-background-noise-texture-backdrop-webpage-header-banner-design%201.png)",
              }}
            ></div>
          </div>

          {/* Profile Info Overlay (Avatar & Name) */}
          <div className="relative px-4 pb-6 mt-[-64px] flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="flex flex-col items-start gap-4 w-full min-w-0 sm:flex-row sm:items-end sm:gap-6">
              {/* Avatar */}
              <div className="relative w-24 h-24 rounded-full border-4 border-white bg-white p-1 flex-shrink-0 sm:w-32 sm:h-32">
                <div className="w-full h-full rounded-full overflow-hidden relative bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center">
                  {user?.data?.avatar_url ? (
                    <Image
                      src={user.data.avatar_url}
                      alt="Profile"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-white text-3xl font-semibold sm:text-4xl">
                      {getInitials(user?.data?.name)}
                    </span>
                  )}
                </div>
              </div>

              {/* Name & Status */}
              <div className="min-w-0 sm:mb-4">
                <h3 className="text-xl font-bold text-[#1F1F1F] font-sans truncate sm:text-2xl sm:text-white">
                  {user?.data?.name || "User Name"}
                </h3>
                <p className="text-[#6B6B6B] text-sm font-sans mb-2 truncate sm:text-gray-300">
                  {user?.data?.email || "email@example.com"}
                </p>
                <span className="bg-[#3197A5]/10 text-[#0B6D86] text-xs px-2 py-1 rounded font-medium sm:bg-white/20 sm:backdrop-blur-md sm:text-white">
                  {user?.data?.subscription?.isActive
                    ? t("profile_status_subscribed")
                    : t("profile_status_free")}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex items-center justify-start overflow-x-auto px-4 h-12 border-t border-gray-100 scrollbar-hide sm:px-6">
            {["Informasi Pribadi", "Referral", "Berlangganan", "Keamanan"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`h-full flex-shrink-0 whitespace-nowrap px-4 text-sm font-medium font-sans relative transition-colors sm:px-6 ${
                    currentTab === tab
                      ? "text-[#3197A5]"
                      : "text-[#8E8E8E] hover:text-gray-700"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {tab === "Informasi Pribadi" && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    )}
                    {tab === "Referral" && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                    )}
                    {tab === "Berlangganan" && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                        />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                    )}
                    {tab === "Keamanan" && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                      </svg>
                    )}
                    {t(TAB_LABEL_KEYS[tab])}
                  </span>
                  {currentTab === tab && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#3197A5]"></span>
                  )}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Content Tabs */}
        <div>
          {currentTab === "Informasi Pribadi" && <PersonalInfoTab />}
          {currentTab === "Referral" && <ReferralTab />}
          {currentTab === "Berlangganan" && <SubscriptionTab />}
          {currentTab === "Keamanan" && <SecurityTab />}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <DashboardLayout activeItem="Profile">
          <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3197A5]"></div>
          </div>
        </DashboardLayout>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
