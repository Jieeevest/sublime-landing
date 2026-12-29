"use client";

import { useState } from "react";
import { Eye, EyeOff, Info } from "lucide-react";
import { useChangePasswordMutation } from "@/redux/api/sublimeApi";
import { useI18n } from "@/i18n";
import toast from "react-hot-toast";

export default function SecurityTab() {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const togglePassword = (field: keyof typeof showPassword) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async () => {
    // Basic validation
    if (
      !formData.oldPassword ||
      !formData.newPassword ||
      !formData.confirmPassword
    ) {
      toast.error(t("profile_security_required"));
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error(t("profile_security_min_length"));
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error(t("profile_security_mismatch"));
      return;
    }

    try {
      await changePassword({
        current_password: formData.oldPassword,
        new_password: formData.newPassword,
      }).unwrap();

      toast.success(t("profile_security_success"));

      // Reset form
      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      const e = err as { data?: { description?: string; message?: string } };
      const errorMessage =
        e?.data?.description ||
        e?.data?.message ||
        t("profile_security_failed");
      toast.error(errorMessage);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 font-sans">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-[#1F1F1F]">
          {t("profile_security_title")}
        </h3>
        <p className="text-sm text-[#8E8E8E] mt-1">
          {t("profile_security_desc")}
        </p>
      </div>
      <div className="space-y-6 max-w-xl">
        {/* Old Password */}
        <div className="space-y-2">
          <div className="relative border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors group">
            <label className="block text-xs text-gray-400 mb-1 group-focus-within:text-[#3197A5] transition-colors">
              {t("profile_security_old")}
            </label>
            <input
              type={showPassword.old ? "text" : "password"}
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              className="w-full outline-none text-[#1F1F1F] text-sm font-medium bg-transparent pr-8"
              placeholder={t("profile_security_old_placeholder")}
            />
            <button
              onClick={() => togglePassword("old")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword.old ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="space-y-2">
          <div className="relative border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors group">
            <label className="block text-xs text-gray-400 mb-1 group-focus-within:text-[#3197A5] transition-colors">
              {t("profile_security_new")}
            </label>
            <input
              type={showPassword.new ? "text" : "password"}
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full outline-none text-[#1F1F1F] text-sm font-medium bg-transparent pr-8"
              placeholder={t("profile_security_new_placeholder")}
            />
            <button
              onClick={() => togglePassword("new")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword.new ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400 ml-1">
            <Info size={12} className="text-gray-400" />
            <span>{t("profile_security_new_hint")}</span>
          </div>
        </div>

        {/* Confirm New Password */}
        <div className="space-y-2">
          <div className="relative border border-gray-200 rounded-lg px-4 py-3 focus-within:border-[#3197A5] transition-colors group">
            <label className="block text-xs text-gray-400 mb-1 group-focus-within:text-[#3197A5] transition-colors">
              {t("profile_security_confirm")}
            </label>
            <input
              type={showPassword.confirm ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full outline-none text-[#1F1F1F] text-sm font-medium bg-transparent pr-8"
              placeholder={t("profile_security_confirm_placeholder")}
            />
            <button
              onClick={() => togglePassword("confirm")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-[#3197A5] hover:bg-[#288a96] text-white px-6 py-3 rounded-full font-medium text-sm transition-colors shadow-lg shadow-[#3197A5]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            )}
            {t("profile_save")}
          </button>
        </div>
      </div>
    </div>
  );
}
