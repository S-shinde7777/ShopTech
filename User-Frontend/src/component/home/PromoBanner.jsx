import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchBanners, normalizeBanner } from "../../utils/backendAdapter";

const PromoBanner = ({
  bannerIndex = 0,
}) => {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const data = await fetchBanners();
        const normalized = data.map((banner, index) => normalizeBanner(banner, index));
        setBanners(normalized.filter((banner) => banner.type === "promo"));
      } catch (error) {
        console.error("Failed to load promo banners:", error);
        setBanners([]);
      }
    };

    loadBanners();
  }, []);

  const banner = banners[bannerIndex] || banners[0];

  if (!banner) return null;

  return (
    <section className="st-container pb-12 md:pb-16">
      <div
        className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${banner.background} shadow-xl shadow-slate-900/10 sm:rounded-[34px]`}
      >
        {/* =====================================================
            DECORATIVE ELEMENTS
        ===================================================== */}

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

        {/* =====================================================
            CONTENT GRID
        ===================================================== */}

        <div className="relative grid min-h-[430px] md:min-h-[400px] lg:grid-cols-[1fr_0.9fr]">
          {/* =================================================
              CONTENT
          ================================================= */}

          <div className="relative z-10 flex flex-col justify-center px-5 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
            {/* Eyebrow */}

            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
              <Sparkles
                size={11}
                className="text-white"
              />

              {banner.eyebrow}
            </div>

            {/* Heading */}

            <h2 className="max-w-lg font-display text-[34px] font-bold leading-[1] tracking-[-0.05em] text-white sm:text-[44px] lg:text-[50px]">
              {banner.title}
            </h2>

            {/* Description */}

            <p className="mt-4 max-w-md text-sm leading-6 text-white/65">
              {banner.description}
            </p>

            {/* CTA */}

            <div className="mt-7">
              <Link
                to={banner.buttonLink}
                className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100"
              >
                {banner.buttonText}

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* =================================================
              IMAGE
          ================================================= */}

          <div className="absolute inset-x-0 bottom-0 h-[45%] md:h-[50%] lg:absolute lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[52%]">
            <img
              src={banner.image}
              alt={banner.title}
              className="h-full w-full object-cover"
            />

            {/* Mobile gradient */}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent lg:hidden" />

            {/* Desktop gradient */}

            <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent lg:block" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;