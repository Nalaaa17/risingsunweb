'use client';

import { Suspense, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2,
  Copy,
  Download,
  Edit3,
  MessageCircle,
} from 'lucide-react';
import { BRAND_INFO } from '@/data/siteData';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { Navbar } from '@/components/Navbar';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Footer } from '@/components/Footer';

interface ServiceConfig {
  id: string;
  label: string;
  specLabel: string;
  options: string[];
}

const SERVICE_CONFIGS: ServiceConfig[] = [
  {
    id: 'pdh',
    label: 'PDH Organisasi',
    specLabel: 'Pilih Bahan PDH',
    options: ['Nagata Drill', 'American Drill', 'Unione Drill'],
  },
  {
    id: 'pdl',
    label: 'PDL Lapangan',
    specLabel: 'Pilih Bahan PDL',
    options: ['American Drill', 'Nagata Drill', 'Ripstop Outdoor'],
  },
  {
    id: 'kaos',
    label: 'Kaos Custom & Event',
    specLabel: 'Pilih Bahan Kaos',
    options: ['Cotton Combed 24s', 'Cotton Combed 30s'],
  },
  {
    id: 'vest',
    label: 'Vest Lapangan',
    specLabel: 'Pilih Bahan Vest',
    options: ['American Drill', 'Ripstop'],
  },
  {
    id: 'jersey',
    label: 'Jersey Full Print',
    specLabel: 'Pilih Bahan Jersey',
    options: ['Dryfit Milano', 'Dryfit Benzema'],
  },
  {
    id: 'lanyard',
    label: 'Lanyard & ID Card',
    specLabel: 'Pilih Paket Lanyard / ID Card',
    options: [
      'Lanyard Kain Tisu 2cm×90cm',
      'ID Card PVC 54×86mm (0,95mm)',
      'Paket Lanyard + ID Card PVC',
    ],
  },
];

function KontakBriefForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') ?? '';

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [organization, setOrganization] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    SERVICE_CONFIGS.some((s) => s.id === initialService) ? [initialService] : []
  );
  const [serviceSpecs, setServiceSpecs] = useState<Record<string, string>>(() => {
    const found = SERVICE_CONFIGS.find((s) => s.id === initialService);
    return found ? { [found.id]: found.options[0] } : {};
  });
  const [quantityAndDesc, setQuantityAndDesc] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState('');

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLTextAreaElement | null>(null);

  const toggleService = (config: ServiceConfig) => {
    setSelectedServices((prev) => {
      const exists = prev.includes(config.id);
      if (exists) {
        return prev.filter((item) => item !== config.id);
      }
      setServiceSpecs((specs) => ({
        ...specs,
        [config.id]: specs[config.id] ?? config.options[0],
      }));
      return [...prev, config.id];
    });
  };

  const setSpecForService = (serviceId: string, option: string) => {
    setServiceSpecs((prev) => ({ ...prev, [serviceId]: option }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !contact.trim() || !quantityAndDesc.trim()) {
      setErrorMsg(
        'Mohon isi Nama, Nomor WA/Email, serta Rincian Jumlah & Kebutuhan.'
      );
      return;
    }

    setErrorMsg('');

    const isSponsorshipOnly =
      selectedServices.length === 1 && selectedServices[0] === 'sponsorship';

    const itemLines = selectedServices
      .map((id) => {
        const cfg = SERVICE_CONFIGS.find((s) => s.id === id);
        if (!cfg) return null;
        const spec = serviceSpecs[id] ?? cfg.options[0];
        return `  • ${cfg.label}: ${spec}`;
      })
      .filter(Boolean) as string[];

    const briefLines = [
      isSponsorshipOnly
        ? 'Halo Tim Partnership Rising Sun Konveksi Jember!'
        : 'Halo Admin Rising Sun Konveksi Jember!',
      isSponsorshipOnly
        ? 'Kami ingin mengajukan kolaborasi Sponsorship / Media Partner:'
        : 'Saya ingin konsultasi & pesan produksi dengan detail berikut:',
      `- Nama: ${name.trim()}`,
      `- Kontak: ${contact.trim()}`,
      organization.trim()
        ? `- Organisasi / Instansi: ${organization.trim()}`
        : null,
      itemLines.length > 0
        ? '- Pilihan Produk & Bahan:\n' + itemLines.join('\n')
        : null,
      `- Rincian Jumlah & Catatan: ${quantityAndDesc.trim()}`,
      '',
      'Mohon info estimasi harga dan langkah selanjutnya ya. Terima kasih!',
    ]
      .filter((line) => line !== null)
      .join('\n');

    setPreparedBrief(briefLines);
    setCopyStatus('');

    // Open WhatsApp directly on submit
    window.open(buildWhatsAppUrl(briefLines), '_blank', 'noopener,noreferrer');

    window.setTimeout(() => {
      confirmationRef.current?.focus();
    }, 50);
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      const timeoutPromise = new Promise<never>((_, reject) =>
        window.setTimeout(() => reject(new Error('timeout')), 1500)
      );
      await Promise.race([
        navigator.clipboard.writeText(preparedBrief),
        timeoutPromise,
      ]);
      setCopyStatus('Brief berhasil disalin ke clipboard.');
    } catch {
      previewRef.current?.select();
      setCopyStatus('Silakan salin teks brief yang sudah ditandai di bawah.');
    }
  };

  const handleDownload = () => {
    if (!preparedBrief) return;
    const blob = new Blob([preparedBrief], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'brief-rising-sun-konveksi.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleEdit = () => {
    setPreparedBrief(null);
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);
  };

  const activeConfigs = SERVICE_CONFIGS.filter((c) =>
    selectedServices.includes(c.id)
  );

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Vertical Form */}
      {preparedBrief ? (
        <div
          ref={confirmationRef}
          tabIndex={-1}
          className="clay-card rounded-[28px] bg-white p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-emeraldDeep">
            <CheckCircle2 className="h-5 w-5" strokeWidth={2.2} />
            <h2 className="text-xl font-extrabold">
              Terima Kasih Telah Menghubungi Kami!
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-warmGray">
            Brief pesanan Anda sudah siap dan jendela WhatsApp Admin telah
            dibuka. Tim kami akan segera merespons konsultasi desain dan
            estimasi produksinya pada jam operasional (Senin–Sabtu, 09.00–17.00
            WIB).
          </p>

          <textarea
            ref={previewRef}
            readOnly
            value={preparedBrief}
            rows={9}
            aria-label="Pratinjau brief pesanan"
            className="mt-4 w-full rounded-2xl bg-linen p-4 font-sans text-xs leading-relaxed text-espresso focus:outline-none focus:ring-2 focus:ring-coral sm:text-sm"
          />

          {copyStatus && (
            <p role="status" className="mt-2 text-xs font-bold text-emeraldDeep">
              {copyStatus}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(preparedBrief)}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-coral inline-flex items-center gap-2 px-5 py-3 text-xs font-bold sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
              <span>Buka WhatsApp Lagi</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="clay-btn-sand inline-flex items-center gap-2 px-4 py-3 text-xs font-bold"
            >
              <Copy className="h-4 w-4" strokeWidth={2} />
              <span>Salin Brief</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="clay-btn-sand inline-flex items-center gap-2 px-4 py-3 text-xs font-bold"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              <span>Unduh .txt</span>
            </button>

            <button
              type="button"
              onClick={handleEdit}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-bold text-warmGray hover:text-espresso"
            >
              <Edit3 className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Ubah Detail</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="clay-card space-y-5 rounded-[28px] bg-white p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="brief-name"
              className="block text-xs font-bold uppercase tracking-wider text-espresso"
            >
              Nama Lengkap *
            </label>
            <input
              ref={nameInputRef}
              id="brief-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Raka Pratama"
              className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/60 focus:outline-none focus:ring-2 focus:ring-coral"
            />
          </div>

          <div>
            <label
              htmlFor="brief-contact"
              className="block text-xs font-bold uppercase tracking-wider text-espresso"
            >
              Nomor WhatsApp / Email *
            </label>
            <input
              id="brief-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Contoh: 0812xxxx"
              className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/60 focus:outline-none focus:ring-2 focus:ring-coral"
            />
          </div>

          <div>
            <label
              htmlFor="brief-org"
              className="block text-xs font-bold uppercase tracking-wider text-espresso"
            >
              Organisasi / Kampus / Komunitas
            </label>
            <input
              id="brief-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Contoh: HMJ Manajemen UNEJ"
              className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/60 focus:outline-none focus:ring-2 focus:ring-coral"
            />
          </div>

          {/* Step 1: Select Product Categories */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-espresso">
              Pilih Kebutuhan Produk
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SERVICE_CONFIGS.map((service) => {
                const active = selectedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleService(service)}
                    className={`px-3.5 py-2 text-xs font-bold ${
                      active ? 'clay-pill-active' : 'clay-pill-idle'
                    }`}
                  >
                    {service.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Dynamic Per-Item Material / Variant Form */}
          {activeConfigs.length > 0 && (
            <div className="space-y-4 rounded-2xl bg-linen p-4 sm:p-5">
              {activeConfigs.map((cfg) => {
                const chosen = serviceSpecs[cfg.id] ?? cfg.options[0];
                return (
                  <div key={cfg.id}>
                    <label className="block text-xs font-extrabold text-espresso">
                      {cfg.specLabel}
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {cfg.options.map((opt) => {
                        const isSelected = chosen === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSpecForService(cfg.id, opt)}
                            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                              isSelected
                                ? 'bg-espresso text-white'
                                : 'bg-white text-warmGray hover:text-espresso'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <label
              htmlFor="brief-desc"
              className="block text-xs font-bold uppercase tracking-wider text-espresso"
            >
              Rincian Jumlah &amp; Deadline *
            </label>
            <textarea
              id="brief-desc"
              required
              rows={4}
              value={quantityAndDesc}
              onChange={(e) => setQuantityAndDesc(e.target.value)}
              placeholder="Contoh: 35 pcs, rencana dipakai awal bulan depan."
              className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/60 focus:outline-none focus:ring-2 focus:ring-coral"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-2xl bg-softPeach px-4 py-2.5 text-xs font-bold text-coralDark"
            >
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="clay-btn-coral flex w-full items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            <span>Kirim Pesanan via WhatsApp</span>
          </button>
        </form>
      )}

      {/* Workshop Info Stacked Below */}
      <div className="clay-card rounded-[26px] bg-white p-6 text-sm text-warmGray">
        <p className="font-extrabold text-espresso">Workshop Sumbersari</p>
        <p className="mt-1">{BRAND_INFO.address}</p>
        <p className="mt-1">{BRAND_INFO.hours}</p>
      </div>
    </div>
  );
}

export default function KontakPage() {
  return (
    <div className="min-h-screen bg-linen text-espresso">
      <Navbar />
      <Breadcrumbs
        items={[{ label: 'Home', href: '/' }, { label: 'Kontak' }]}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pb-14 lg:pt-6"
      >
        <div className="mx-auto mb-8 max-w-3xl">
          <h1 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-espresso sm:text-5xl">
            Susun Brief{' '}
            <span className="font-serif font-normal italic text-coral">
              Pesanan.
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-warmGray">
            Pilih produk dan bahannya di bawah ini, lalu klik kirim untuk
            langsung terhubung ke WhatsApp Admin kami.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="clay-card mx-auto max-w-3xl rounded-[28px] bg-white p-8 text-sm font-bold text-warmGray">
              Memuat formulir brief...
            </div>
          }
        >
          <KontakBriefForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
