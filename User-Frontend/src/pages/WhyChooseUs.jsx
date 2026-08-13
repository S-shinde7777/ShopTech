import React from "react";
import {
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
  FiCheckCircle,
} from "react-icons/fi";

const features = [
  {
    id: 1,
    icon: <FiTruck size={30} />,
    title: "Free Shipping",
    description: "Enjoy free delivery on all orders above ₹999 across India.",
  },
  {
    id: 2,
    icon: <FiShield size={30} />,
    title: "Secure Payments",
    description: "100% secure checkout with trusted payment gateways.",
  },
  {
    id: 3,
    icon: <FiRefreshCw size={30} />,
    title: "Easy Returns",
    description: "7-day hassle-free returns and quick refund processing.",
  },
  {
    id: 4,
    icon: <FiHeadphones size={30} />,
    title: "24/7 Support",
    description: "Friendly support available whenever you need help.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24">
      <div className="section-shell">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-600">
            Why choose us
          </span>
          <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
            Shopping made easy & secure
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            We combine premium product quality, seamless delivery and attentive customer support for a better shopping experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.id}
              className="group rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(79,70,229,0.12)]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.07)]">
          <div className="grid lg:grid-cols-2">
            <div>
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200"
                alt="Shopping lifestyle"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
                Our promise
              </span>
              <h2 className="mt-4 text-4xl font-black text-slate-900">
                We deliver more than products
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Every order is carefully packed and delivered with quality assurance, helping you shop with confidence from start to finish.
              </p>

              <div className="mt-8 space-y-4 text-slate-700">
                {["Premium quality products", "Fast and reliable delivery", "Easy exchange & returns", "Trusted by 15,000+ customers"].map((text) => (
                  <div key={text} className="flex items-center gap-3">
                    <FiCheckCircle className="text-xl text-green-500" />
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </div>

              <button className="primary-btn mt-10 w-fit">Learn more</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;