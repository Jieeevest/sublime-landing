"use client";

import { useI18n } from "@/i18n";

type Section = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type PrivacyContent = {
  heading: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
  contactHeading: string;
  contactBody: string;
  contactEmail: string;
};

const content: Record<"id" | "en", PrivacyContent> = {
  id: {
    heading: "Kebijakan Privasi",
    lastUpdated: "Terakhir diperbarui: 26 November 2026",
    intro:
      "Strovia (\"kami\", \"kita\") berkomitmen untuk melindungi privasi Anda. Kebijakan Privasi ini menjelaskan jenis informasi yang kami kumpulkan ketika Anda menggunakan aplikasi dan situs web kami, bagaimana kami menggunakannya, kepada siapa kami dapat membagikannya, serta hak-hak Anda atas data tersebut. Dengan menggunakan layanan kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini.",
    sections: [
      {
        title: "1. Informasi yang Kami Kumpulkan",
        paragraphs: [
          "Kami mengumpulkan informasi yang Anda berikan secara langsung serta data yang dihasilkan dari interaksi Anda dengan layanan kami:",
        ],
        bullets: [
          "Data akun: nama depan, nama belakang, alamat email, dan kata sandi yang telah dienkripsi.",
          "Data pembayaran dan langganan: status langganan, riwayat transaksi, serta metadata pembayaran. Rincian kartu/instrumen pembayaran diproses langsung oleh penyedia pembayaran pihak ketiga dan tidak kami simpan di server kami.",
          "Data penggunaan: sesi audio yang Anda dengarkan, durasi, kemajuan rehabilitasi, serta preferensi konten.",
          "Data perangkat & teknis: alamat IP, jenis perangkat, sistem operasi, bahasa, dan identifikasi browser untuk keperluan keamanan dan peningkatan layanan.",
          "Kode referral & data afiliasi: jika Anda menggunakan atau membagikan kode referral, kami menyimpan relasi referral untuk perhitungan komisi.",
        ],
      },
      {
        title: "2. Bagaimana Kami Menggunakan Informasi",
        paragraphs: [
          "Informasi yang kami kumpulkan digunakan untuk tujuan-tujuan berikut:",
        ],
        bullets: [
          "Menyediakan, memelihara, dan mempersonalisasi layanan audio subliminal dan konten edukasi Strovia.",
          "Memproses pembayaran, mengelola langganan, dan menghitung komisi referral.",
          "Mengirim notifikasi penting terkait akun, transaksi, dan pembaruan layanan.",
          "Meningkatkan kualitas konten, pengalaman pengguna, dan performa aplikasi berdasarkan data agregat.",
          "Mendeteksi dan mencegah aktivitas penipuan, penyalahgunaan, atau pelanggaran syarat dan ketentuan.",
          "Memenuhi kewajiban hukum yang berlaku di Indonesia.",
        ],
      },
      {
        title: "3. Berbagi Informasi dengan Pihak Ketiga",
        paragraphs: [
          "Kami tidak menjual data pribadi Anda. Kami hanya membagikan data kepada pihak ketiga dalam keadaan terbatas berikut:",
        ],
        bullets: [
          "Penyedia layanan pembayaran (payment gateway) untuk memproses transaksi langganan.",
          "Penyedia infrastruktur cloud dan analitik (contohnya Google Analytics) untuk hosting dan pengukuran performa, dengan data yang telah dianonimkan sebisa mungkin.",
          "Aparat penegak hukum atau otoritas berwenang apabila diwajibkan oleh hukum atau proses hukum yang sah.",
          "Pihak lain dengan persetujuan tegas Anda.",
        ],
      },
      {
        title: "4. Keamanan Data",
        paragraphs: [
          "Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang wajar untuk melindungi data Anda, termasuk enkripsi kata sandi, pembatasan akses internal, dan penggunaan HTTPS untuk transmisi data. Namun, tidak ada metode transmisi atau penyimpanan elektronik yang 100% aman. Anda bertanggung jawab menjaga kerahasiaan kredensial akun Anda dan harus segera menghubungi kami jika mencurigai adanya akses tidak sah.",
        ],
      },
      {
        title: "5. Cookie dan Teknologi Pelacakan",
        paragraphs: [
          "Kami menggunakan cookie dan teknologi serupa untuk mempertahankan sesi login, menyimpan preferensi bahasa, serta menganalisis penggunaan layanan. Anda dapat menonaktifkan cookie melalui pengaturan browser, namun beberapa fitur mungkin tidak berfungsi dengan baik.",
        ],
      },
      {
        title: "6. Hak Anda atas Data Pribadi",
        paragraphs: [
          "Sepanjang diizinkan oleh hukum yang berlaku, Anda memiliki hak untuk:",
        ],
        bullets: [
          "Mengakses dan memperoleh salinan data pribadi Anda.",
          "Memperbarui atau mengoreksi data yang tidak akurat.",
          "Meminta penghapusan akun dan data pribadi Anda.",
          "Menarik persetujuan pemrosesan data untuk tujuan tertentu.",
          "Mengajukan keluhan mengenai pemrosesan data Anda.",
        ],
      },
      {
        title: "7. Penyimpanan Data",
        paragraphs: [
          "Kami menyimpan data pribadi Anda selama akun aktif dan selama diperlukan untuk menyediakan layanan atau memenuhi kewajiban hukum. Setelah akun ditutup, data akan dihapus atau dianonimkan dalam jangka waktu yang wajar, kecuali diwajibkan untuk disimpan lebih lama oleh peraturan perundang-undangan.",
        ],
      },
      {
        title: "8. Privasi Anak",
        paragraphs: [
          "Layanan Strovia ditujukan untuk pengguna berusia 17 tahun ke atas atau digunakan dengan pengawasan orang tua/wali untuk tujuan rehabilitasi stroke. Kami tidak secara sadar mengumpulkan data dari anak di bawah 13 tahun. Jika Anda mengetahui bahwa anak Anda telah memberikan data kepada kami, silakan hubungi kami untuk melakukan penghapusan.",
        ],
      },
      {
        title: "9. Penafian Medis",
        paragraphs: [
          "Strovia adalah alat pendukung berbasis audio subliminal dan bukan pengganti saran, diagnosis, atau perawatan medis profesional. Data kemajuan rehabilitasi yang kami kumpulkan bertujuan untuk mempersonalisasi pengalaman Anda, bukan sebagai rekam medis resmi. Selalu konsultasikan kondisi kesehatan Anda dengan tenaga medis yang berkualifikasi.",
        ],
      },
      {
        title: "10. Perubahan Kebijakan",
        paragraphs: [
          "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan material akan diinformasikan melalui aplikasi atau email ke alamat terdaftar Anda. Tanggal \"Terakhir diperbarui\" di atas akan selalu mencerminkan versi terbaru.",
        ],
      },
    ],
    contactHeading: "Hubungi Kami",
    contactBody:
      "Jika Anda memiliki pertanyaan, permintaan, atau keluhan terkait Kebijakan Privasi ini atau pemrosesan data pribadi Anda, silakan hubungi kami melalui:",
    contactEmail: "support@strovia.app",
  },
  en: {
    heading: "Privacy Policy",
    lastUpdated: "Last updated: November 26, 2026",
    intro:
      "Strovia (\"we\", \"us\", \"our\") is committed to protecting your privacy. This Privacy Policy describes the types of information we collect when you use our application and website, how we use it, with whom we may share it, and your rights regarding that data. By using our services, you agree to the practices described in this policy.",
    sections: [
      {
        title: "1. Information We Collect",
        paragraphs: [
          "We collect information you provide directly as well as data generated from your interactions with our services:",
        ],
        bullets: [
          "Account data: first name, last name, email address, and an encrypted password.",
          "Payment and subscription data: subscription status, transaction history, and payment metadata. Card/instrument details are processed directly by third-party payment providers and are not stored on our servers.",
          "Usage data: audio sessions you listen to, duration, rehabilitation progress, and content preferences.",
          "Device & technical data: IP address, device type, operating system, language, and browser identifiers for security and service improvement.",
          "Referral & affiliate data: if you use or share a referral code, we store the referral relationship to calculate commissions.",
        ],
      },
      {
        title: "2. How We Use Information",
        paragraphs: [
          "The information we collect is used for the following purposes:",
        ],
        bullets: [
          "Providing, maintaining, and personalizing Strovia's subliminal audio and educational content.",
          "Processing payments, managing subscriptions, and calculating referral commissions.",
          "Sending important notifications regarding your account, transactions, and service updates.",
          "Improving content quality, user experience, and application performance based on aggregated data.",
          "Detecting and preventing fraudulent activity, abuse, or violations of our terms and conditions.",
          "Complying with legal obligations applicable in Indonesia.",
        ],
      },
      {
        title: "3. Sharing Information with Third Parties",
        paragraphs: [
          "We do not sell your personal data. We only share data with third parties in the following limited circumstances:",
        ],
        bullets: [
          "Payment gateway providers to process subscription transactions.",
          "Cloud infrastructure and analytics providers (e.g. Google Analytics) for hosting and performance measurement, anonymized where possible.",
          "Law enforcement or competent authorities when required by law or valid legal process.",
          "Other parties with your explicit consent.",
        ],
      },
      {
        title: "4. Data Security",
        paragraphs: [
          "We implement reasonable technical and organizational security measures to protect your data, including password encryption, internal access restrictions, and HTTPS for data in transit. However, no method of electronic transmission or storage is 100% secure. You are responsible for keeping your account credentials confidential and should contact us immediately if you suspect unauthorized access.",
        ],
      },
      {
        title: "5. Cookies and Tracking Technologies",
        paragraphs: [
          "We use cookies and similar technologies to keep you logged in, remember language preferences, and analyze service usage. You can disable cookies through your browser settings, but some features may not function properly.",
        ],
      },
      {
        title: "6. Your Rights Regarding Personal Data",
        paragraphs: [
          "To the extent permitted by applicable law, you have the right to:",
        ],
        bullets: [
          "Access and obtain a copy of your personal data.",
          "Update or correct inaccurate data.",
          "Request deletion of your account and personal data.",
          "Withdraw consent to data processing for specific purposes.",
          "Lodge a complaint regarding the processing of your data.",
        ],
      },
      {
        title: "7. Data Retention",
        paragraphs: [
          "We retain your personal data for as long as your account is active and as needed to provide our services or comply with legal obligations. After an account is closed, data will be deleted or anonymized within a reasonable period, unless longer retention is required by law.",
        ],
      },
      {
        title: "8. Children's Privacy",
        paragraphs: [
          "Strovia's services are intended for users aged 17 or older, or for use under parental/guardian supervision for stroke rehabilitation purposes. We do not knowingly collect data from children under 13. If you believe your child has provided us with data, please contact us for removal.",
        ],
      },
      {
        title: "9. Medical Disclaimer",
        paragraphs: [
          "Strovia is a subliminal-audio-based support tool and is not a substitute for professional medical advice, diagnosis, or treatment. Rehabilitation progress data we collect is used to personalize your experience, not as an official medical record. Always consult a qualified healthcare provider regarding your condition.",
        ],
      },
      {
        title: "10. Changes to This Policy",
        paragraphs: [
          "We may update this Privacy Policy from time to time. Material changes will be communicated through the application or via email to your registered address. The \"Last updated\" date above will always reflect the most recent version.",
        ],
      },
    ],
    contactHeading: "Contact Us",
    contactBody:
      "If you have any questions, requests, or complaints about this Privacy Policy or the processing of your personal data, please contact us at:",
    contactEmail: "support@strovia.app",
  },
};

export default function PrivacyPolicyContent() {
  const { lang } = useI18n();
  const c = content[lang];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
        <header className="mb-10 border-b border-gray-200 pb-8">
          <h1 className="text-3xl font-semibold text-[#1a4152] sm:text-4xl">
            {c.heading}
          </h1>
          <p className="mt-3 text-sm text-gray-500">{c.lastUpdated}</p>
        </header>

        <p className="mb-10 text-base leading-relaxed text-gray-700">
          {c.intro}
        </p>

        <div className="space-y-10">
          {c.sections.map((section) => (
            <article key={section.title}>
              <h2 className="mb-3 text-xl font-semibold text-[#1a4152]">
                {section.title}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mb-3 text-base leading-relaxed text-gray-700"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="ml-5 list-disc space-y-2 text-base leading-relaxed text-gray-700">
                  {section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <footer className="mt-12 rounded-lg bg-[#f5f8fa] p-6">
          <h2 className="mb-3 text-xl font-semibold text-[#1a4152]">
            {c.contactHeading}
          </h2>
          <p className="mb-2 text-base leading-relaxed text-gray-700">
            {c.contactBody}
          </p>
          <a
            href={`mailto:${c.contactEmail}`}
            className="text-base font-medium text-[#1a4152] underline hover:opacity-80"
          >
            {c.contactEmail}
          </a>
        </footer>
      </div>
    </section>
  );
}
