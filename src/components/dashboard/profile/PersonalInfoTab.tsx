"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  useGetMeQuery,
  useUpdateMeMutation,
  useUploadAvatarMutation,
} from "@/redux/api/sublimeApi";
import { useI18n } from "@/i18n";
import toast from "react-hot-toast";

const getInitials = (name: string) => {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

export default function PersonalInfoTab() {
  const { t } = useI18n();
  const { data: user, refetch } = useGetMeQuery(undefined);
  const [updateMe, { isLoading: isUpdating }] = useUpdateMeMutation();
  const [uploadAvatar, { isLoading: isUploadingAvatar }] =
    useUploadAvatarMutation();
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    gender: "",
  });

  const genderToDisplay = (g?: string) => {
    if (g === "male") return "Pria";
    if (g === "female") return "Wanita";
    if (g === "other") return "Lainnya";
    return "";
  };

  const genderToApi = (g: string) => {
    if (g === "Pria") return "male";
    if (g === "Wanita") return "female";
    if (g === "Lainnya") return "other";
    return undefined;
  };

  useEffect(() => {
    if (user?.data) {
      const names = user.data.name ? user.data.name.split(" ") : ["", ""];
      const firstName = names[0] || "";
      const lastName = names.slice(1).join(" ") || "";

      setFormData({
        firstName,
        lastName,
        email: user.data.email || "",
        phone: user.data.phone_number || "",
        birthDate: user.data.birth_date || "",
        gender: genderToDisplay(user.data.gender),
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadAvatar(formData).unwrap();
      await updateMe({ avatar_url: res.data.avatar_url }).unwrap();
      toast.success(t("profile_photo_success"));
    } catch (error) {
      console.error("Failed to upload avatar", error);
      toast.error(t("profile_photo_failed"));
    }
  };

  const handleSubmit = async () => {
    try {
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();

      await updateMe({
        name: fullName,
        phone_number: formData.phone,
        birth_date: formData.birthDate,
        gender: genderToApi(formData.gender),
      }).unwrap();

      toast.success(t("profile_update_success"));
      refetch();
    } catch (error) {
      console.error("Failed to update profile", error);
      toast.error(t("profile_update_failed"));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Photo Upload */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 flex flex-col items-center h-fit">
        <h3 className="self-start text-lg font-bold text-[#1F1F1F] mb-6">
          {t("profile_photo_title")}
        </h3>
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleAvatarChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => avatarInputRef.current?.click()}
          disabled={isUploadingAvatar}
          className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-dashed border-gray-300 flex items-center justify-center mb-6 cursor-pointer hover:bg-gray-50 transition-colors group disabled:cursor-wait"
        >
          <div className="absolute inset-2 rounded-full overflow-hidden bg-gradient-to-br from-primary to-primary-600 flex items-center justify-center">
            {user?.data?.avatar_url ? (
              <Image
                src={user.data.avatar_url}
                alt="Profile"
                fill
                className="object-cover opacity-100 group-hover:opacity-75 transition-opacity"
              />
            ) : (
              <span className="text-white text-3xl font-semibold sm:text-4xl group-hover:opacity-0 transition-opacity">
                {getInitials(user?.data?.name)}
              </span>
            )}
          </div>

          {isUploadingAvatar ? (
            <div className="z-10 w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <div className="z-10 flex flex-col items-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="drop-shadow-md"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              <span className="text-xs font-medium mt-1 drop-shadow-md">
                {t("profile_photo_update")}
              </span>
            </div>
          )}
        </button>

        <p className="text-gray-400 text-xs text-center">
          {t("profile_photo_allowed")}
        </p>
      </div>

      {/* Right Column: Personal Info Form */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 lg:col-span-2">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-[#1F1F1F]">
            {t("profile_personal_title")}
          </h3>
          <p className="text-sm text-[#8E8E8E] mt-1">
            {t("profile_personal_desc")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <div className="space-y-2">
            <div className="border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors">
              <label className="block text-xs text-gray-400 mb-1">
                {t("profile_first_name")}
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full outline-none text-[#1F1F1F] text-sm font-sans"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors">
              <label className="block text-xs text-gray-400 mb-1">
                {t("profile_last_name")}
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full outline-none text-[#1F1F1F] text-sm font-sans"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors">
              <label className="block text-xs text-gray-400 mb-1">
                {t("profile_email")}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className="w-full outline-none text-[#1F1F1F] text-sm font-sans bg-gray-50 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="border border-gray-200 rounded-lg px-3 py-3 flex items-center gap-2 bg-gray-50">
                <span className="text-lg">🇮🇩</span>
                <span className="text-[#1F1F1F] text-sm">+62</span>
              </div>
              <div className="flex-1 border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors">
                <label className="block text-xs text-gray-400 mb-1">
                  {t("profile_phone")}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full outline-none text-[#1F1F1F] text-sm font-sans"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between cursor-pointer focus-within:border-[#3197A5] transition-colors">
              <div className="w-full">
                <label className="block text-xs text-gray-400 mb-1">
                  {t("profile_birth_date")}
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate || ""}
                  onChange={handleChange}
                  className="w-full outline-none text-[#1F1F1F] text-sm font-sans bg-transparent"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="border border-gray-200 rounded-lg px-4 py-3 flex items-center justify-between cursor-pointer">
              <div className="w-full">
                <label className="block text-xs text-gray-400 mb-1">
                  {t("profile_gender")}
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full outline-none text-[#1F1F1F] text-sm font-sans bg-transparent appearance-none"
                >
                  <option value="" disabled>
                    {t("profile_gender_placeholder")}
                  </option>
                  <option value="Wanita">{t("profile_gender_female")}</option>
                  <option value="Pria">{t("profile_gender_male")}</option>
                  <option value="Lainnya">{t("profile_gender_other")}</option>
                </select>
              </div>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8E8E8E"
                strokeWidth="2"
                className="pointer-events-none"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={isUpdating}
            className="bg-[#3197A5] hover:bg-[#288a96] text-white px-6 py-3 rounded-full font-medium text-sm transition-colors shadow-lg shadow-[#3197A5]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isUpdating && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            {t("profile_save")}
          </button>
        </div>
      </div>
    </div>
  );
}
