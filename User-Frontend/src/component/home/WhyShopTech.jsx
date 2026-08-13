import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import SectionHeader from "../common/SectionHeader";

const WhyShopTech = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "Secure by design",
      description:
        "Your account and checkout experience are built around safe and protected transactions.",
    },
    {
      icon: Truck,
      title: "Fast, reliable delivery",
      description:
        "Get your orders delivered with clear tracking and dependable shipping.",
    },
    {
      icon: RotateCcw,
      title: "Easy returns",
      description:
        "Changed your mind? Our return experience is designed to stay simple.",
    },
    {
      icon: Headphones,
      title: "Real support",
      description:
        "Need help with an order or product? Support is always within reach.",
    },
  ];

  const promises = [
    "Curated products",
    "Clear pricing",
    "Simple checkout",
    "Mobile-first experience",
  ];

  return (
    <section className="st-container st-section">
      <SectionHeader
        eyebrow="Why ShopTech"
        title="Shopping should feel this easy."
        description="We focus on the details that make discovering, choosing and buying products feel effortless."
      />

      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        {/* =====================================================
            LEFT FEATURE PANEL
        ===================================================== */}

        <div className="relative overflow-hidden rounded-[28px] bg-slate-950 p-6 text-white sm:p-8 lg:min-h-[470px] lg:p-10">
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-indigo-600/25 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />

          <div className="relative flex h-full flex-col">
            {/* Small badge */}

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 backdrop-blur">
              <Sparkles
                size={11}
                className="text-indigo-300"
              />

              Built for better shopping
            </div>

            {/* Main statement */}

            <h3 className="mt-7 max-w-md font-display text-3xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-4xl lg:text-[46px]">
              Less friction.
              <br />
              <span className="text-indigo-300">
                More confidence.
              </span>
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              From discovering a product to receiving it at your door,
              ShopTech is designed to keep the experience clean, clear and
              enjoyable.
            </p>

            {/* Promise list */}

            <div className="mt-auto pt-10">
              <div className="grid gap-2 sm:grid-cols-2">
                {promises.map((promise) => (
                  <div
                    key={promise}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3"
                  >
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-indigo-300"
                    />

                    <span className="text-xs font-semibold text-slate-300">
                      {promise}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            RIGHT BENEFITS
        ===================================================== */}

        <div className="grid gap-3 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(16,24,40,0.08)] sm:p-6"
              >
                {/* Number */}

                <div className="absolute right-5 top-5 font-display text-[44px] font-bold leading-none tracking-[-0.06em] text-slate-100">
                  0{index + 1}
                </div>

                {/* Icon */}

                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eeedff] text-[#635BFF] transition duration-300 group-hover:scale-105">
                  <Icon size={21} strokeWidth={2} />
                </div>

                {/* Content */}

                <div className="relative mt-7">
                  <h4 className="font-display text-base font-bold tracking-[-0.02em] text-slate-950 sm:text-lg">
                    {benefit.title}
                  </h4>

                  <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400 sm:text-sm">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom accent */}

                <div className="mt-6 h-1 w-8 rounded-full bg-[#635BFF]/15 transition-all duration-300 group-hover:w-14 group-hover:bg-[#635BFF]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyShopTech;