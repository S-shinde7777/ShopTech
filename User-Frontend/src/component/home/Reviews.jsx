import {
  CheckCircle2,
  Quote,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import reviews from "../../data/reviews";
import Rating from "../common/Rating";
import SectionHeader from "../common/SectionHeader";

const Reviews = () => {
  const averageRating = (
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length
  ).toFixed(1);

  return (
    <section className="st-container st-section pb-20">
      <SectionHeader
        eyebrow="Customer stories"
        title="Loved by shoppers"
        description="Real experiences from people who found something worth coming back for."
        actionText="Shop with confidence"
        actionLink="/shop"
      />

      {/* =====================================================
          RATING SUMMARY
      ===================================================== */}

      <div className="mb-6 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Main rating */}

        <div className="relative overflow-hidden rounded-[26px] bg-[#eeedff] p-6 sm:p-8">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#635BFF]/10 blur-2xl" />

          <div className="relative">
            <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#635BFF]">
              ShopTech rating
            </div>

            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-5xl font-bold leading-none tracking-[-0.06em] text-slate-950 sm:text-6xl">
                {averageRating}
              </span>

              <div className="pb-1">
                <Rating
                  value={Number(averageRating)}
                  showValue={false}
                  showReviews={false}
                  size={16}
                />

                <div className="mt-1 text-[10px] font-semibold text-slate-500">
                  Based on {reviews.length}+ customer stories
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <div className="rounded-xl bg-white/75 px-3 py-2 text-[10px] font-bold text-slate-600">
                Verified buyers
              </div>

              <div className="rounded-xl bg-white/75 px-3 py-2 text-[10px] font-bold text-slate-600">
                Product-focused
              </div>

              <div className="rounded-xl bg-white/75 px-3 py-2 text-[10px] font-bold text-slate-600">
                Mobile friendly
              </div>
            </div>
          </div>
        </div>

        {/* Trust statement */}

        <div className="flex items-center rounded-[26px] border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-8">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={21} />
            </div>

            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em] text-slate-950 sm:text-2xl">
              The best part of shopping is knowing what you're getting.
            </h3>

            <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-400 sm:text-sm">
              That's why we keep product information clear, pricing visible
              and the buying journey simple from start to finish.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          MOBILE REVIEWS
      ===================================================== */}

      <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide md:hidden">
        {reviews.slice(0, 5).map((review) => (
          <article
            key={review.id}
            className="w-[300px] shrink-0 rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 font-display text-xs font-bold text-white">
                  {review.initials}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {review.name}
                  </div>

                  <div className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                    <CheckCircle2 size={11} />
                    Verified buyer
                  </div>
                </div>
              </div>

              <Quote
                size={17}
                className="text-slate-200"
              />
            </div>

            <div className="mt-4">
              <Rating
                value={review.rating}
                showValue={false}
                showReviews={false}
                size={13}
              />
            </div>

            <h3 className="mt-4 font-display text-sm font-bold text-slate-950">
              {review.title}
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-500">
              {review.review}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="max-w-[170px] truncate text-[10px] font-semibold text-slate-400">
                {review.product}
              </span>

              <span className="text-[10px] font-medium text-slate-400">
                {review.date}
              </span>
            </div>
          </article>
        ))}

        <Link
          to="/shop"
          className="flex w-[150px] shrink-0 flex-col items-center justify-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5 text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#635BFF] shadow-sm">
            <ArrowRight size={18} />
          </div>

          <div className="mt-4 font-display text-sm font-bold text-slate-900">
            Start shopping
          </div>

          <div className="mt-1 text-[10px] leading-4 text-slate-400">
            See what you can discover
          </div>
        </Link>
      </div>

      {/* =====================================================
          DESKTOP REVIEWS
      ===================================================== */}

      <div className="hidden grid-cols-3 gap-4 md:grid">
        {reviews.slice(0, 6).map((review) => (
          <article
            key={review.id}
            className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(16,24,40,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 font-display text-sm font-bold text-white">
                  {review.initials}
                </div>

                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {review.name}
                  </div>

                  <div className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                    <CheckCircle2 size={11} />
                    Verified buyer
                  </div>
                </div>
              </div>

              <Quote
                size={19}
                className="text-slate-200 transition group-hover:text-[#635BFF]/20"
              />
            </div>

            <div className="mt-5">
              <Rating
                value={review.rating}
                showValue={false}
                showReviews={false}
                size={14}
              />
            </div>

            <h3 className="mt-4 font-display text-base font-bold tracking-[-0.02em] text-slate-950">
              {review.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {review.review}
            </p>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="max-w-[180px] truncate text-[10px] font-bold text-slate-400">
                {review.product}
              </span>

              <span className="text-[10px] font-medium text-slate-400">
                {review.date}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Reviews;