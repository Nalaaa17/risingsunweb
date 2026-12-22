const DEFAULT_WA_NUMBER = '6285231556501';

export function getWhatsAppNumber(): string {
  const envNumber = process.env.NEXT_PUBLIC_WA_NUMBER;
  if (!envNumber) return DEFAULT_WA_NUMBER;
  return envNumber.replace(/\D/g, '') || DEFAULT_WA_NUMBER;
}

export function buildWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getGeneralConsultWaUrl(): string {
  return buildWhatsAppUrl(
    'Halo Admin Rising Sun Konveksi Jember! Saya mau konsultasi terkait desain, rekomendasi bahan, dan estimasi produksi apparel custom.'
  );
}

export function getProductOrderWaUrl(params: {
  name: string;
  material: string;
  priceFull: string;
}): string {
  const message = [
    'Halo Admin Rising Sun Konveksi Jember! Saya tertarik tanya produk ini:',
    `- Produk: ${params.name}`,
    `- Bahan: ${params.material}`,
    `- Estimasi Harga: ${params.priceFull}`,
    '',
    'Boleh info detail dan konsultasi desainnya?',
  ].join('\n');

  return buildWhatsAppUrl(message);
}

export function getSponsorshipWaUrl(params: {
  name: string;
  organization: string;
  needType: string;
  notes?: string;
}): string {
  const lines = [
    'Halo Tim Partnership Rising Sun Konveksi Jember!',
    'Kami ingin mengajukan kolaborasi Sponsorship / Media Partner:',
    `- Nama Pengaju: ${params.name}`,
    `- Organisasi / Event: ${params.organization}`,
    `- Kebutuhan & Estimasi Jumlah: ${params.needType}`,
  ];

  if (params.notes && params.notes.trim().length > 0) {
    lines.push(`- Tanggal Event / Catatan: ${params.notes.trim()}`);
  }

  lines.push('', 'Terima kasih, mohon arahannya untuk langkah selanjutnya.');

  return buildWhatsAppUrl(lines.join('\n'));
}
