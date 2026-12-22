export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#686058]">
      {/* Studio Radial Lighting Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 75%, rgba(215, 205, 192, 0.75) 0%, rgba(130, 120, 108, 0.3) 45%, rgba(74, 68, 61, 0.9) 100%)',
        }}
      />

      {/* Architectural Grid Hairlines & Top-Right Circle Accent */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-[6vh] border-t border-white/15" />
        <div className="absolute inset-x-0 bottom-[6vh] border-t border-white/15" />
        <div className="absolute inset-y-0 right-[8vw] hidden border-l border-white/15 lg:block" />
        <div className="absolute inset-y-0 right-[24vw] hidden border-l border-white/15 lg:block" />
        <div className="absolute -right-[6vw] top-[6vh] hidden h-[34vh] w-[34vh] rounded-full border border-white/15 lg:block" />
      </div>

      {/* Top-Left Logo Aligned With Left Text Margin */}
      <div className="absolute left-[5vw] top-[5vh] z-30">
        <img
          src="/images/logo-risingsun.png"
          alt="Rising Sun Convect"
          className="h-10 w-auto object-contain brightness-0 invert lg:h-12"
        />
      </div>

      {/* Full-Bleed Left Column: Upper Headline/Copy + Lower Larger Quote */}
      <div className="relative z-20 flex h-full w-full flex-col justify-between px-[5vw] pb-[9vh] pt-[15vh]">
        <div className="max-w-full lg:max-w-[46vw]">
          <h1 className="font-sans text-[clamp(3.6rem,6vw,7rem)] font-bold uppercase leading-[0.95] tracking-tight text-[#F5F2EB]">
            MADE TO
            <span className="mt-1 block font-serif text-[clamp(4rem,6.8vw,7.8rem)] font-normal italic normal-case leading-[1.0] tracking-normal text-[#F5F2EB]">
              Represent.
            </span>
          </h1>

          <p className="mt-5 min-w-[300px] max-w-[36vw] text-[clamp(1rem,1.2vw,1.3rem)] leading-relaxed text-[#F5F2EB]/90">
            Lebih dari sekadar konveksi, Rising Sun Konveksi menghadirkan
            seragam organisasi, kaos event, dan apparel custom berkarakter yang
            layak dibanggakan.
          </p>
        </div>

        <p className="max-w-full min-w-[300px] font-serif text-[clamp(1.35rem,2.1vw,2.15rem)] italic leading-[1.3] text-[#F5F2EB]/95 lg:max-w-[44vw]">
          “Setiap seragam organisasi, kaos panitia, dan vest lapangan membawa
          identitas timnya, kami pastikan jahitan, bahan, dan detailnya layak
          untuk diingat.”
        </p>
      </div>

      {/* Large 3-Person Cutout Anchored Flush Bottom-Right */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 flex h-[62vh] w-auto max-w-none items-end justify-end sm:h-[78vh] lg:h-[92vh]">
        <img
          src="/images/hero/hero-kaos-event-cutout.png"
          alt="Panitia mengenakan kaos event produksi Rising Sun Konveksi Jember"
          loading="eager"
          decoding="async"
          className="h-full w-auto object-contain object-bottom drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)]"
        />
      </div>
    </section>
  );
}
