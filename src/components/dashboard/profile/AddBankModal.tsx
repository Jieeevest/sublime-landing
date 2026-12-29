"use client";

import { X, ChevronDown, Check, Info } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n";
import toast from "react-hot-toast";

const BANK_OPTIONS = [
  { name: "BCA", code: "bca" },
  { name: "Mandiri", code: "mandiri" },
  { name: "BNI", code: "bni" },
  { name: "BRI", code: "bri" },
  { name: "BSI", code: "bsi" },
  { name: "CIMB Niaga", code: "cimb" },
  { name: "Bank Jago", code: "jago" },
  { name: "SeaBank", code: "seabank" },
  { name: "Danamon", code: "danamon" },
  { name: "Permata", code: "permata" },
  { name: "BTN", code: "btn" },
  { name: "OCBC", code: "ocbc" },
  { name: "Maybank", code: "maybank" },
  { name: "Bank Mega", code: "mega" },
  { name: "Allo Bank", code: "allo" },
];

interface AddBankModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    bank_name: string;
    bank_code: string;
    account_number: string;
    account_holder_name: string;
  }) => Promise<void>;
  isLoading?: boolean;
}

export default function AddBankModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
}: AddBankModalProps) {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    bank_name: "BCA",
    bank_code: "bca",
    account_number: "",
    account_holder_name: "",
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.account_number || !formData.account_holder_name) {
      toast.error(t("profile_bank_incomplete"));
      return;
    }
    await onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-[24px] w-full max-w-[500px] p-6 shadow-2xl relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-[#1E1E1E]">
            {t("profile_bank_title")}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1.5 font-medium">
              {t("profile_bank_name")}
            </label>
            <div className="relative">
              <select
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-[#1E1E1E] appearance-none focus:outline-none focus:ring-1 focus:ring-[#3197A5] focus:border-[#3197A5] transition-all"
                value={formData.bank_name}
                onChange={(e) => {
                  const selected = BANK_OPTIONS.find(b => b.name === e.target.value);
                  setFormData({ ...formData, bank_name: e.target.value, bank_code: selected?.code || "" });
                }}
              >
                {BANK_OPTIONS.map(b => (
                  <option key={b.code} value={b.name}>{b.name}</option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1.5 font-medium">
              {t("profile_bank_account_number")}
            </label>
            <input
              type="text"
              placeholder={t("profile_bank_account_number_placeholder")}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-[#1E1E1E] placeholder:text-gray-300 focus:outline-none focus:ring-1 focus:ring-[#3197A5] focus:border-[#3197A5] transition-all"
              value={formData.account_number}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                setFormData({ ...formData, account_number: val });
              }}
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1.5 font-medium">
              {t("profile_bank_holder")}
            </label>
            <input
              type="text"
              placeholder={t("profile_bank_holder_placeholder")}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-[#1E1E1E] placeholder:text-gray-300 focus:outline-none focus:ring-1 focus:ring-[#3197A5] focus:border-[#3197A5] transition-all"
              value={formData.account_holder_name}
              onChange={(e) =>
                setFormData({ ...formData, account_holder_name: e.target.value })
              }
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Info size={16} className="text-gray-400" />
            <p className="text-[10px] text-gray-400 leading-tight">
              {t("profile_bank_note")}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              {t("profile_cancel")}
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 bg-[#3197A5] text-white rounded-full text-sm font-medium hover:bg-[#288a96] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? t("profile_bank_saving") : t("profile_bank_save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
