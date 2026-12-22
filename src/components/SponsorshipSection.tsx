'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Handshake, Send, Sparkles } from 'lucide-react';
import { getSponsorshipWaUrl } from '@/lib/whatsapp';

export function SponsorshipSection() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [needType, setNeedType] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !organization.trim() || !needType.trim()) {
      setErrorMsg(
        'Mohon lengkapi nama, organisasi/event, dan jenis kebutuhannya ya.'
      );
      setSubmitted(false);
      return;
    }

    setErrorMsg('');
    setSubmitted(true);

    const waUrl = getSponsorshipWaUrl({
      name: name.trim(),
      organization: organization.trim(),
      needType: needType.trim(),
      notes: notes.trim(),
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="sponsorship"
      aria-labelledby="sponsorship-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="clay-card rounded-[32px] bg-sageBg p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-emeraldDeep shadow-sm">
              <Handshake className="h-4 w-4 text-sage" strokeWidth={2.2} />
              <span>Sponsorship &amp; Media Partner</span>
            </div>

            <h2
              id="sponsorship-heading"
              className="mt-5 text-[30px] font-extrabold leading-tight tracking-tight text-emeraldDeep sm:text-[36px]"
            >
              Lagi Garap Event Kampus atau{' '}
              <span className="font-serif font-normal italic text-sage">
                Komunitas?
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-emeraldDeep/80 sm:text-base">
              Rising Sun terbuka untuk kolaborasi sponsorship apparel panitia,
              lanyard event, maupun media partner di Jember dan sekitarnya.
              Isi form singkat ini agar langsung terhubung ke tim partnership
              kami.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm font-semibold text-emeraldDeep">
              <li className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-sage" strokeWidth={2.2} />
                <span>Potongan harga khusus seragam &amp; lanyard panitia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-sage" strokeWidth={2.2} />
                <span>Opsi barter publikasi &amp; dukungan media partner</span>
              </li>
            </ul>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[26px] bg-white p-6 shadow-[0_14px_34px_-14px_rgba(27,77,62,0.14)] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sponsor-name"
                    className="block text-xs font-bold uppercase tracking-wider text-espresso"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="sponsor-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Putri"
                    className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/65 focus:outline-none focus:ring-2 focus:ring-emeraldDeep"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sponsor-org"
                    className="block text-xs font-bold uppercase tracking-wider text-espresso"
                  >
                    Organisasi / Event
                  </label>
                  <input
                    id="sponsor-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Contoh: BEM Fasilkom UNEJ"
                    className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/65 focus:outline-none focus:ring-2 focus:ring-emeraldDeep"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="sponsor-need"
                  className="block text-xs font-bold uppercase tracking-wider text-espresso"
                >
                  Jenis Kebutuhan &amp; Estimasi Jumlah
                </label>
                <input
                  id="sponsor-need"
                  type="text"
                  required
                  value={needType}
                  onChange={(e) => setNeedType(e.target.value)}
                  placeholder="Contoh: Kaos Panitia 60 pcs + Lanyard 120 pcs"
                  className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/65 focus:outline-none focus:ring-2 focus:ring-emeraldDeep"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="sponsor-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-espresso"
                >
                  Tanggal Event / Catatan{' '}
                  <span className="font-medium normal-case text-warmGray">
                    (opsional)
                  </span>
                </label>
                <input
                  id="sponsor-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Acara 18 November, proposal PDF siap kirim"
                  className="mt-1.5 w-full rounded-2xl bg-linen px-4 py-3 text-sm font-medium text-espresso placeholder:text-warmGray/65 focus:outline-none focus:ring-2 focus:ring-emeraldDeep"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl bg-softPeach px-4 py-2.5 text-xs font-bold text-coralDark"
                >
                  {errorMsg}
                </p>
              )}

              {submitted && !errorMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-2xl bg-sageMist px-4 py-2.5 text-xs font-bold text-emeraldDeep"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                  <span>
                    Format pengajuan siap! Jendela WhatsApp telah dibuka.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="clay-btn-emerald mt-6 flex w-full items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold sm:text-base"
              >
                <Send className="h-4 w-4" strokeWidth={2.2} />
                <span>Ajukan Sponsorship via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
