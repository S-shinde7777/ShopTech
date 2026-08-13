import React from "react";
import { FiStar, FiCheckCircle } from "react-icons/fi";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    review:
      "Absolutely loved the quality! The delivery was quick and the product looks even better than the pictures.",
    date: "2 Days Ago",
  },
  {
    id: 2,
    name: "Priya Verma",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    review:
      "Premium quality with beautiful packaging. Customer support was very helpful. Highly recommended!",
    date: "5 Days Ago",
  },
  {
    id: 3,
    name: "Aman Singh",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    rating: 4,
    review:
      "Comfortable product and exactly as described. Will definitely order again.",
    date: "1 Week Ago",
  },
];

const CustomerReviews = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="amazon-tag">Testimonials</span>
          <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">What our customers say</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Thousands of happy customers trust us for quality products, secure shopping and fast delivery.
          </p>
        </div>

        <div className="mt-14 flex justify-center">
          <div className="rounded-[2rem] border border-slate-200 bg-white px-10 py-8 text-center shadow-[0_20px_40px_rgba(15,23,42,0.05)]">
            <h2 className="text-6xl font-black text-[#b45309]">4.9</h2>
            <div className="mt-3 flex justify-center text-[#f59e0b]">
              {[1, 2, 3, 4, 5].map((i) => (
                <FiStar key={i} fill="currentColor" />
              ))}
            </div>
            <p className="mt-3 text-slate-500">Based on 12,500+ reviews</p>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_35px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img src={review.image} alt={review.name} className="h-16 w-16 rounded-full object-cover" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{review.name}</h3>
                    <div className="mt-1 flex items-center gap-2 text-sm text-green-600">
                      <FiCheckCircle />
                      Verified purchase
                    </div>
                  </div>
                </div>
                <span className="text-sm text-slate-400">{review.date}</span>
              </div>

              <div className="mt-6 flex text-[#f59e0b]">
                {[...Array(review.rating)].map((_, index) => (
                  <FiStar key={index} fill="currentColor" />
                ))}
              </div>

              <p className="mt-5 text-base leading-8 text-slate-600">“{review.review}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;