import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { fetchBanners, normalizeBanner } from "../../utils/backendAdapter";

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const data = await fetchBanners();
        const normalized = data.map((banner, index) => normalizeBanner(banner, index));
        setBanners(normalized.filter((banner) => banner.type === "hero" || banner.type !== "promo"));
      } catch (error) {
        console.error("Failed to load banners:", error);
        setBanners([]);
      }
    };

    loadBanners();
  }, []);

  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        current === banners.length - 1 ? 0 : current + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [banners.length]);

  if (!banners.length) return null;

  const activeBanner = banners[activeIndex];

  const goPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? banners.length - 1 : current - 1
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === banners.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="st-container pt-4 sm:pt-6 lg:pt-8">
      <div className="relative overflow-hidden rounded-[28px] bg-slate-950 shadow-2xl shadow-slate-900/10 sm:rounded-[34px]">
        {/* =====================================================
            BACKGROUND
        ===================================================== */}

        <div className="absolute inset-0">
          <img
            src={activeBanner.image}
            alt=""
            className="h-full w-full object-cover opacity-30 transition-all duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/25" />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <div className="relative min-h-[520px] sm:min-h-[570px] lg:min-h-[590px]">
          <div className="grid h-full lg:grid-cols-2">
            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div className="flex min-h-[520px] items-end px-5 pb-20 pt-12 sm:min-h-[570px] sm:px-8 sm:pb-24 sm:pt-16 lg:min-h-[590px] lg:items-center lg:px-12 lg:pb-20 xl:px-16">
              <div className="max-w-xl">
                {/* Eyebrow */}

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/80 backdrop-blur">
                  <Sparkles
                    size={12}
                    className="text-[#a59fff]"
                  />

                  {activeBanner.eyebrow}
                </div>

                {/* Heading */}

                <h1 className="font-display text-[38px] font-bold leading-[0.96] tracking-[-0.055em] text-white sm:text-[50px] lg:text-[58px] xl:text-[66px]">
                  {activeBanner.title}
                  <br />
                  <span className="text-[#a8a3ff]">
                    {activeBanner.highlight}
                  </span>
                </h1>

                {/* Description */}

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base sm:leading-7">
                  {activeBanner.description}
                </p>

                {/* Buttons */}

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    to={activeBanner.buttonLink}
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100"
                  >
                    {activeBanner.buttonText}

                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to={activeBanner.secondaryLink}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-bold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
                  >
                    {activeBanner.secondaryText}
                  </Link>
                </div>

                {/* Small trust row */}

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold text-white/50 sm:text-xs">
                  <span>Curated products</span>

                  <span className="h-1 w-1 rounded-full bg-white/25" />

                  <span>Secure checkout</span>

                  <span className="h-1 w-1 rounded-full bg-white/25" />

                  <span>Easy returns</span>
                </div>
              </div>
            </div>

            {/* =================================================
                IMAGE SIDE
            ================================================= */}

            <div className="absolute inset-y-0 right-0 hidden w-[54%] lg:block">
              <div className="relative h-full">
                {/* Image */}

                <img
                  src={activeBanner.image}
                  alt={activeBanner.title}
                  className="h-full w-full object-cover transition-all duration-700"
                />

                {/* Gradient */}

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/15 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
              </div>
            </div>
          </div>

          {/* =====================================================
              MOBILE IMAGE
          ===================================================== */}

          <div className="absolute right-0 top-0 h-[245px] w-[100%] lg:hidden">
            <img
              src={activeBanner.image}
              alt={activeBanner.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-slate-950/20 to-slate-950" />
          </div>

          {/* =====================================================
              SLIDER CONTROLS
          ===================================================== */}

          {banners.length > 1 && (
            <>
              {/* Desktop arrows */}

              <button
                type="button"
                onClick={goPrevious}
                aria-label="Previous banner"
                className="absolute bottom-6 left-5 hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 lg:flex xl:left-8"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next banner"
                className="absolute bottom-6 left-16 hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 lg:flex xl:left-[72px]"
              >
                <ChevronRight size={18} />
              </button>

              {/* Mobile arrows */}

              <div className="absolute right-4 top-4 flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={goPrevious}
                  aria-label="Previous banner"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-white backdrop-blur"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next banner"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-white backdrop-blur"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Dots */}

              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 lg:bottom-7">
                {banners.map((banner, index) => (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to banner ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-7 bg-white"
                        : "w-1.5 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;