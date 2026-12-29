"use client";

import {
  useGetMyAffiliateQuery,
  useGetReferralsQuery,
  useGetWithdrawalsQuery,
  useRegisterAffiliateMutation,
  useRequestWithdrawalMutation,
  useGetMeQuery,
  useGetBanksQuery,
  useAddBankMutation,
  useGetWithdrawalBalanceQuery,
} from "@/redux/api/sublimeApi";
import { useState } from "react";
import { useI18n } from "@/i18n";
import toast from "react-hot-toast";
import { Share2, UserPlus, Gift, Copy } from "lucide-react";
import ShareReferralModal from "./ShareReferralModal";
import WithdrawalModal from "./WithdrawalModal";

type ReferralUser = {
  id?: string;
  name?: string;
  email?: string;
  avatar_url?: string | null;
};

type ReferralItem = {
  id: string;
  request_date?: string;
  status?: string;
  commission_amount?: number;
  reward_display?: number;
  referred_user?: ReferralUser;
  referredUser?: ReferralUser;
  subscription_status_label?: string;
};

type WithdrawalItem = {
  id: string;
  amount: string | number;
  status: string;
  requested_at?: string;
  created_at?: string;
};

export default function ReferralTab() {
  const { t, lang } = useI18n();
  const locale = lang === "en" ? "en-US" : "id-ID";
  const { data: userData } = useGetMeQuery(undefined);
  const {
    data: affiliateData,
    isLoading: isLoadingAffiliate,
    refetch: refetchAffiliate,
  } = useGetMyAffiliateQuery(undefined);
  const { data: referralsData } = useGetReferralsQuery(
    {},
    { skip: !affiliateData?.data },
  );
  const { data: withdrawalsData, refetch: refetchWithdrawals } =
    useGetWithdrawalsQuery({}, { skip: !affiliateData?.data });

  const { data: banksData, refetch: refetchBanks } = useGetBanksQuery(undefined);
  const { data: balanceData, refetch: refetchBalance } = useGetWithdrawalBalanceQuery(
    undefined,
    { skip: !affiliateData?.data }
  );

  const [registerAffiliate, { isLoading: isRegistering }] =
    useRegisterAffiliateMutation();
  const [requestWithdrawal, { isLoading: isWithdrawing }] =
    useRequestWithdrawalMutation();
  const [addBank, { isLoading: isAddingBank }] = useAddBankMutation();

  const [copied, setCopied] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);

  // Fallback data
  const referralCode =
    userData?.data?.referral_code ||
    affiliateData?.data?.referralCode ||
    "LOADING...";

  const referralLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/register?ref=${referralCode}`
      : `https://strovia.com/register?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success(t("profile_referral_copy_success"));
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    setIsShareModalOpen(true);
  };

  const handleRegister = async () => {
    try {
      await registerAffiliate({}).unwrap();
      toast.success(t("profile_referral_register_success"));
      refetchAffiliate();
    } catch (error) {
      console.error("Register affiliate error:", error);
      toast.error(t("profile_referral_register_failed"));
    }
  };

  const handleWithdrawalRequest = () => {
    setIsWithdrawModalOpen(true);
  };

  const handleProcessWithdrawal = async (amount: number, bankAccountId: string) => {
    try {
      await requestWithdrawal({ amount, bank_account_id: bankAccountId }).unwrap();
      refetchWithdrawals();
      refetchAffiliate();
      refetchBalance();
    } catch (error) {
      console.error("Withdrawal error:", error);
      toast.error(t("profile_referral_withdraw_failed"));
      throw error;
    }
  };

  const handleUpdateBank = async (data: unknown) => {
    try {
      await addBank(data).unwrap();
      toast.success(t("profile_referral_bank_added"));
      refetchBanks();
    } catch (error) {
      console.error("Add bank error:", error);
      toast.error(t("profile_referral_bank_failed"));
    }
  };

  if (isLoadingAffiliate) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3197A5]"></div>
      </div>
    );
  }

  // If user is not an affiliate yet, show registration view
  if (!affiliateData?.data && !isLoadingAffiliate) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
        <h3 className="text-xl font-bold text-[#1F1F1F] mb-4">
          {t("profile_referral_join_title")}
        </h3>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          {t("profile_referral_join_desc")}
        </p>
        <button
          onClick={handleRegister}
          disabled={isRegistering}
          className="bg-[#3197A5] hover:bg-[#288a96] text-white px-6 py-3 rounded-full font-medium transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto"
        >
          {isRegistering && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
          {t("profile_referral_join_button")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Top Section: Program Info & Balance (Height 307px) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[307px]">
        {/* Left Card: Program Info and Steps */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100 flex flex-col justify-between gap-6 h-full">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#1F1F1F] mb-2">
              {t("profile_referral_title")}
            </h3>
            <p className="text-gray-500 text-sm">
              {t("profile_referral_desc")}
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center max-w-[160px] z-10">
              <div className="w-16 h-16 bg-[#E0F2F4] rounded-full flex items-center justify-center mb-4 text-[#3197A5]">
                <Share2 size={24} strokeWidth={2.5} />
              </div>
              <h4 className="text-xs font-bold text-[#1F1F1F] mb-1">
                {t("profile_referral_share_code")}
              </h4>
              <p className="text-[10px] text-gray-400">
                {t("profile_referral_step1_desc")}
              </p>
            </div>

            {/* Arrow 1 */}
            <div className="hidden md:block absolute left-[22%] top-[30px] w-[15%] text-[#3197A5]">
              <svg
                width="100%"
                height="2"
                viewBox="0 0 100 2"
                fill="none"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="1"
                  x2="100"
                  y2="1"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>
              <div className="absolute right-0 -top-1.5">
                <svg
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M1 1L5 5L1 9" />
                </svg>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center max-w-[200px] z-10">
              <div className="w-16 h-16 bg-[#E0F2F4] rounded-full flex items-center justify-center mb-4 text-[#3197A5]">
                <UserPlus size={24} strokeWidth={2.5} />
              </div>
              <h4 className="text-xs font-bold text-[#1F1F1F] mb-1">
                {t("profile_referral_step2_title")}
              </h4>
              <p className="text-[10px] text-gray-400">
                {t("profile_referral_step2_desc")}
              </p>
            </div>

            {/* Arrow 2 */}
            <div className="hidden md:block absolute right-[22%] top-[30px] w-[15%] text-[#3197A5]">
              <svg
                width="100%"
                height="2"
                viewBox="0 0 100 2"
                fill="none"
                preserveAspectRatio="none"
              >
                <line
                  x1="0"
                  y1="1"
                  x2="100"
                  y2="1"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>
              <div className="absolute right-0 -top-1.5">
                <svg
                  width="6"
                  height="10"
                  viewBox="0 0 6 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M1 1L5 5L1 9" />
                </svg>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center max-w-[160px] z-10">
              <div className="w-16 h-16 bg-[#E0F2F4] rounded-full flex items-center justify-center mb-4 text-[#3197A5]">
                <Gift size={24} strokeWidth={2.5} />
              </div>
              <h4 className="text-xs font-bold text-[#1F1F1F] mb-1">
                {t("profile_referral_step3_title")}
              </h4>
              <p className="text-[10px] text-gray-400">
                {t("profile_referral_step3_desc")}
              </p>
            </div>
          </div>
        </div>

        {/* Right Card: Balance & Code */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 flex flex-col h-full">
          <div className="flex justify-between items-start gap-3 mb-5 sm:mb-6">
            <div className="min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1F1F1F] break-words">
                Rp{" "}
                {Number(
                  balanceData?.data?.balance?.available || 0,
                ).toLocaleString(locale)}
              </h3>
              <p className="text-xs text-gray-400">
                {t("profile_referral_balance")}
              </p>
            </div>
            <button
              onClick={handleWithdrawalRequest}
              className="px-3 sm:px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-medium rounded-full transition-colors flex-shrink-0 whitespace-nowrap"
              title={t("profile_referral_withdraw")}
            >
              {t("profile_referral_withdraw")}
            </button>
          </div>

          <div className="bg-white border border-dashed border-gray-200 rounded-xl p-4 mb-6 relative">
            <p className="text-[10px] text-gray-400 absolute top-2 left-4 bg-white px-1">
              {t("profile_referral_code")}
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-lg font-bold text-[#1F1F1F] tracking-wide">
                {referralCode}
              </span>
              <button
                onClick={handleCopy}
                className="text-[#3197A5] text-xs font-medium flex items-center gap-1 hover:text-[#288a96] transition-colors"
              >
                {copied ? "Copied" : "Copy"}
                {!copied && <Copy size={14} />}
              </button>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="w-full bg-[#3197A5] hover:bg-[#288a96] text-white py-3 rounded-xl font-medium text-sm transition-colors mt-auto"
          >
            {t("profile_referral_share")}
          </button>
        </div>
      </div>

      {/* Bottom Section: Lists (Height 650px) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[650px]">
        {/* Referral List (Takes up 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100 h-full overflow-hidden flex flex-col">
          <h4 className="text-base sm:text-lg font-bold text-[#1F1F1F] mb-5 sm:mb-6">
            {t("profile_referral_friends_title")}
          </h4>

          {/* Empty State */}
          {!referralsData?.data || referralsData.data.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 text-center">
              {/* Placeholder Illustration */}
              <div className="w-32 h-32 bg-[#E0F2F4] rounded-full flex items-center justify-center mb-6 relative">
                <div className="absolute top-0 right-0 w-8 h-8 bg-[#3197A5] rounded-full flex items-center justify-center text-white text-lg font-bold">
                  ?
                </div>
                <UserPlus size={48} className="text-[#3197A5]" />
              </div>
              <h5 className="text-sm font-bold text-[#1F1F1F] mb-1">
                {t("profile_referral_empty_title")}
              </h5>
              <p className="text-xs text-gray-400 max-w-xs mb-6">
                {t("profile_referral_empty_desc")}
              </p>
              <button
                onClick={handleShare}
                className="px-6 py-2.5 bg-[#3197A5] hover:bg-[#288a96] text-white rounded-full text-xs font-medium transition-colors"
              >
                {t("profile_referral_share_code")}
              </button>
            </div>
          ) : (
            <div className="w-full flex-1 overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm text-left">
                <thead className="text-gray-400 text-xs bg-gray-50 rounded-lg">
                  <tr>
                    <th className="py-3 px-4 rounded-l-lg font-medium">
                      {t("profile_referral_col_name")}
                    </th>
                    <th className="py-3 px-4 font-medium">
                      {t("profile_referral_col_date")}
                    </th>
                    <th className="py-3 px-4 font-medium">Reward</th>
                    <th className="py-3 px-4 rounded-r-lg font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {(referralsData.data as ReferralItem[]).map((ref, idx) => {
                    const referredUser = ref.referred_user || ref.referredUser;
                    const date = ref.request_date
                      ? new Date(ref.request_date)
                      : undefined;
                    const isValidDate = date && !Number.isNaN(date.getTime());
                    const rewardValue =
                      typeof ref.reward_display === "number"
                        ? ref.reward_display
                        : ref.commission_amount || 0;
                    const statusRaw: string = ref.status || "pending";
                    const status = statusRaw.toLowerCase();
                    const statusClass =
                      status === "approved" || status === "paid"
                        ? "bg-green-100 text-green-700"
                        : status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-500";

                    return (
                      <tr key={idx}>
                        <td className="py-4 px-4 font-medium text-[#1F1F1F]">
                          {referredUser?.name || "User"}
                          <div className="text-xs text-gray-400 font-normal">
                            {referredUser?.email}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-500">
                          {isValidDate
                            ? date?.toLocaleDateString(locale)
                            : "-"}
                        </td>
                        <td className="py-4 px-4 text-[#3197A5] font-medium">
                          Rp {rewardValue.toLocaleString(locale)}
                        </td>
                        <td className="py-4 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-wide ${statusClass}`}
                          >
                            {statusRaw.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Withdrawal History (Takes up 1 col) */}
        <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100 h-full overflow-hidden flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
            <h4 className="text-base sm:text-lg font-bold text-[#1F1F1F]">
              {t("profile_referral_history_title")}
            </h4>
            <button
              onClick={handleWithdrawalRequest}
              className="text-xs sm:text-sm text-[#3197A5] font-medium hover:underline whitespace-nowrap flex-shrink-0"
            >
              {t("profile_referral_request_withdraw")}
            </button>
          </div>

          {!withdrawalsData?.data || withdrawalsData.data.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 text-center">
              <div className="w-24 h-24 bg-[#E0F2F4] rounded-full flex items-center justify-center mb-6">
                {/* Receipt Icon placeholder */}
                <div className="w-12 h-14 border-2 border-[#3197A5] rounded bg-white flex flex-col items-center justify-center gap-1 relative">
                  <div className="w-6 h-1 bg-gray-200 rounded-full"></div>
                  <div className="w-6 h-1 bg-gray-200 rounded-full"></div>
                  <div className="absolute -right-2 -top-2 w-5 h-5 bg-[#3197A5] text-white flex items-center justify-center rounded-full text-[10px]">
                    x
                  </div>
                </div>
              </div>
              <h5 className="text-sm font-bold text-[#1F1F1F] mb-1">
                {t("profile_referral_history_empty_title")}
              </h5>
              <p className="text-xs text-gray-400 max-w-xs">
                {t("profile_referral_history_empty_desc")}
              </p>
            </div>
          ) : (
            <div className="space-y-4 flex-1 overflow-y-auto">
              {(withdrawalsData.data as WithdrawalItem[]).map((wd, idx) => {
                const amountNumber = Number(wd.amount || 0);
                const dateSource = wd.requested_at || wd.created_at;
                const date = dateSource ? new Date(dateSource) : undefined;
                const isValidDate = date && !Number.isNaN(date.getTime());
                const statusLower = wd.status.toLowerCase();
                const statusClass =
                  statusLower === "completed"
                    ? "bg-green-100 text-green-700"
                    : statusLower === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700";

                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 border border-gray-100 rounded-xl"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#1F1F1F]">
                        Rp {amountNumber.toLocaleString(locale)}
                      </p>
                      <p className="text-xs text-gray-400">
                        {isValidDate ? date?.toLocaleDateString(locale) : "-"}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-1 rounded-full ${statusClass}`}
                    >
                      {statusLower}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ShareReferralModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        referralLink={referralLink}
      />

      <WithdrawalModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        balance={Number(balanceData?.data?.balance?.available || 0)}
        savedBank={(banksData?.data as any[])?.[0] ?? null}
        onUpdateBank={handleUpdateBank}
        onRequestWithdrawal={handleProcessWithdrawal}
        isLoadingAction={isAddingBank || isWithdrawing}
      />
    </div>
  );
}
