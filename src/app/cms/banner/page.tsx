/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "@/components/ui/Modal";
import {
  useGetAdminBannersQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
  useUploadThumbnailMutation,
} from "@/redux/api/sublimeApi";

type Banner = {
  id: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
  starts_at?: string | null;
  ends_at?: string | null;
  metadata?: { image_url_en?: string } | null;
};

type BannerSlot = {
  placement: string;
  title: string;
  description: string;
  width: number;
  height: number;
};

const slots: BannerSlot[] = [
  {
    placement: "mobile_home_hero",
    title: "Banner Utama",
    description: "Paling atas di Home. Tidak bisa diklik.",
    width: 4872,
    height: 1352,
  },
  {
    placement: "mobile_home_subscription",
    title: "Banner Berlangganan",
    description: "Di bawah daftar audio. Klik membuka halaman langganan.",
    width: 3308,
    height: 1104,
  },
  {
    placement: "mobile_home_referral",
    title: "Banner Referral",
    description: "Klik membuka Program Referral.",
    width: 3308,
    height: 1104,
  },
  {
    placement: "mobile_home_chat",
    title: "Banner Chat AI",
    description: "Paling bawah di Home. Klik membuka chat.",
    width: 1600,
    height: 1104,
  },
];

function toLocalInput(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
}

export default function CmsBannerPage() {
  return (
    <div className="p-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Banner Mobile</h1>
        <p className="text-gray-600">
          Kelola banner di halaman Home aplikasi. Slot dengan lebih dari satu
          banner aktif tampil sebagai carousel. Slot tanpa banner aktif memakai
          banner bawaan aplikasi.
        </p>
      </div>

      {slots.map((slot) => (
        <BannerSlotCard key={slot.placement} slot={slot} />
      ))}
    </div>
  );
}

function BannerSlotCard({ slot }: { slot: BannerSlot }) {
  const { data, isLoading, isFetching, isError } = useGetAdminBannersQuery({
    placement: slot.placement,
    limit: 100,
    sortBy: "sort_order",
    sortDir: "ASC",
  });
  const [updateBanner] = useUpdateBannerMutation();
  const [deleteBanner, { isLoading: isDeleting }] = useDeleteBannerMutation();
  const [isAdding, setIsAdding] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const banners: Banner[] = data?.data ?? [];
  const nextOrder = Math.max(-1, ...banners.map((b) => b.sort_order)) + 1;

  const handleMove = async (from: number, to: number) => {
    const reordered = [...banners];
    const [moved] = reordered.splice(from, 1);
    reordered.splice(to, 0, moved);

    setIsMoving(true);
    try {
      await Promise.all(
        reordered.map((b, index) =>
          b.sort_order === index
            ? null
            : updateBanner({ id: b.id, sort_order: index }).unwrap(),
        ),
      );
    } catch {
      toast.error("Gagal mengubah urutan banner.");
    } finally {
      setIsMoving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteBanner(deleteId).unwrap();
      toast.success("Banner berhasil dihapus.");
    } catch {
      toast.error("Gagal menghapus banner.");
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800">{slot.title}</h2>
      <p className="mt-1 text-sm text-gray-500">{slot.description}</p>
      <p className="mt-1 text-xs text-gray-400">
        Ukuran disarankan {slot.width} x {slot.height} px (PNG, JPG, atau WebP).
        Gambar dengan rasio lain akan terpotong seperti di pratinjau.
      </p>

      {isLoading ? (
        <p className="py-10 text-center text-sm text-gray-400">Memuat...</p>
      ) : isError ? (
        <p className="py-10 text-center text-sm text-red-500">
          Gagal memuat banner. Silakan muat ulang halaman.
        </p>
      ) : (
        <>
          <div className="mt-5 grid gap-6 xl:grid-cols-2">
            {banners.map((banner, index) => (
              <BannerSlotForm
                key={banner.id}
                slot={slot}
                banner={banner}
                position={index}
                total={banners.length}
                isMoveDisabled={isMoving || isFetching}
                onMove={handleMove}
                onDelete={() => setDeleteId(banner.id)}
              />
            ))}
            {isAdding && (
              <BannerSlotForm
                slot={slot}
                newOrder={nextOrder}
                onClose={() => setIsAdding(false)}
              />
            )}
          </div>
          {!isAdding && (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="mt-5 flex items-center gap-2 rounded-full border border-[#3197A5] px-5 py-2 text-sm font-medium text-[#3197A5] transition-colors hover:bg-[#3197A5]/5"
            >
              <Plus className="h-4 w-4" />
              Tambah banner
            </button>
          )}
        </>
      )}

      <Modal
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        title="Hapus Banner"
      >
        <p className="text-gray-600">
          Banner ini akan hilang dari aplikasi. Untuk menyembunyikannya
          sementara, cukup nonaktifkan.
        </p>
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => setDeleteId(null)}
            className="rounded-lg bg-gray-100 px-4 py-2 font-medium text-gray-600 transition-colors hover:bg-gray-200"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {isDeleting ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </Modal>
    </div>
  );
}

function BannerSlotForm({
  slot,
  banner,
  position = 0,
  total = 0,
  isMoveDisabled,
  newOrder,
  onMove,
  onDelete,
  onClose,
}: {
  slot: BannerSlot;
  banner?: Banner;
  position?: number;
  total?: number;
  isMoveDisabled?: boolean;
  newOrder?: number;
  onMove?: (from: number, to: number) => void;
  onDelete?: () => void;
  onClose?: () => void;
}) {
  const [uploadThumbnail] = useUploadThumbnailMutation();
  const [createBanner] = useCreateBannerMutation();
  const [updateBanner] = useUpdateBannerMutation();

  const [imageId, setImageId] = useState(banner?.image_url ?? "");
  const [imageEn, setImageEn] = useState(banner?.metadata?.image_url_en ?? "");
  const [fileId, setFileId] = useState<File | null>(null);
  const [fileEn, setFileEn] = useState<File | null>(null);
  const [isActive, setIsActive] = useState(banner?.is_active ?? true);
  const [startsAt, setStartsAt] = useState(toLocalInput(banner?.starts_at));
  const [endsAt, setEndsAt] = useState(toLocalInput(banner?.ends_at));
  const [isSaving, setIsSaving] = useState(false);

  const upload = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await uploadThumbnail(formData).unwrap();
    return res.data.thumbnail_url;
  };

  const handleSave = async () => {
    if (!imageId) {
      toast.error("Gambar Bahasa Indonesia wajib diisi.");
      return;
    }
    if (startsAt && endsAt && endsAt <= startsAt) {
      toast.error("Waktu selesai harus setelah waktu mulai.");
      return;
    }

    setIsSaving(true);
    try {
      const imageUrl = fileId ? await upload(fileId) : imageId;
      const imageUrlEn = fileEn ? await upload(fileEn) : imageEn;
      const payload = {
        title: slot.title,
        placement: slot.placement,
        image_url: imageUrl,
        is_active: isActive,
        metadata: { ...banner?.metadata, image_url_en: imageUrlEn },
      };
      const starts = startsAt ? new Date(startsAt).toISOString() : null;
      const ends = endsAt ? new Date(endsAt).toISOString() : null;

      if (banner) {
        await updateBanner({
          id: banner.id,
          ...payload,
          starts_at: starts,
          ends_at: ends,
        }).unwrap();
      } else {
        await createBanner({
          ...payload,
          sort_order: newOrder,
          ...(starts && { starts_at: starts }),
          ...(ends && { ends_at: ends }),
        }).unwrap();
        onClose?.();
      }

      setImageId(imageUrl);
      setImageEn(imageUrlEn);
      setFileId(null);
      setFileEn(null);
      toast.success("Banner berhasil disimpan.");
    } catch {
      toast.error("Gagal menyimpan banner.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-5 rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">
          {banner ? `Banner ${position + 1}` : "Banner baru"}
        </h3>
        {banner ? (
          <div className="flex items-center gap-1 text-gray-500">
            <button
              type="button"
              aria-label="Naikkan urutan"
              disabled={isMoveDisabled || position === 0}
              onClick={() => onMove?.(position, position - 1)}
              className="rounded-full p-2 hover:bg-gray-100 disabled:opacity-30"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Turunkan urutan"
              disabled={isMoveDisabled || position === total - 1}
              onClick={() => onMove?.(position, position + 1)}
              className="rounded-full p-2 hover:bg-gray-100 disabled:opacity-30"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Hapus banner"
              onClick={onDelete}
              className="rounded-full p-2 text-red-500 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            Batal
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <BannerImageInput
          id={`${slot.placement}-${banner?.id ?? "new"}-id`}
          label="Bahasa Indonesia"
          ratio={slot.width / slot.height}
          required
          preview={imageId}
          onSelect={(file, url) => {
            setFileId(file);
            setImageId(url);
          }}
        />
        <BannerImageInput
          id={`${slot.placement}-${banner?.id ?? "new"}-en`}
          label="Bahasa Inggris"
          ratio={slot.width / slot.height}
          hint="Jika kosong, memakai gambar Bahasa Indonesia."
          preview={imageEn}
          onSelect={(file, url) => {
            setFileEn(file);
            setImageEn(url);
          }}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-gray-700">
          Mulai tayang (opsional)
          <input
            type="datetime-local"
            value={startsAt}
            onChange={(e) => setStartsAt(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm font-normal outline-none focus:border-[#3197A5]"
          />
        </label>
        <label className="text-sm font-medium text-gray-700">
          Selesai tayang (opsional)
          <input
            type="datetime-local"
            value={endsAt}
            onChange={(e) => setEndsAt(e.target.value)}
            className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-2 text-sm font-normal outline-none focus:border-[#3197A5]"
          />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 accent-[#3197A5]"
          />
          Aktif
        </label>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-full bg-[#3197A5] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[#288a96] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </div>
  );
}

function BannerImageInput({
  id,
  label,
  hint,
  ratio,
  required,
  preview,
  onSelect,
}: {
  id: string;
  label: string;
  ratio: number;
  hint?: string;
  required?: boolean;
  preview: string;
  onSelect: (file: File, previewUrl: string) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </p>
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onSelect(file, URL.createObjectURL(file));
        }}
        className="peer sr-only"
      />
      <label
        htmlFor={id}
        style={{ aspectRatio: ratio }}
        className="mt-2 flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-gray-300 bg-gray-50 hover:border-[#3197A5] peer-focus-visible:ring-2 peer-focus-visible:ring-[#3197A5]"
      >
        {preview ? (
          <img
            src={preview}
            alt={`Pratinjau banner ${label}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex items-center gap-2 text-gray-500">
            <ImagePlus className="h-5 w-5" />
            <span className="text-sm font-medium">Pilih gambar</span>
          </span>
        )}
      </label>
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}
