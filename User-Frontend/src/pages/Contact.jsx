import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock3,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";

const Contact = () => {
  const [faqOpen, setFaqOpen] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Order support",
    message: "",
  });

  const [submitted, setSubmitted] =
    useState(false);

  const faqs = [
    {
      question: "How can I track my order?",
      answer:
        "Open My Orders from your account to view your order status and tracking timeline. Once backend tracking is connected, real-time shipment updates will appear there.",
    },
    {
      question: "Can I cancel my order?",
      answer:
        "Order cancellation depends on the current order status. Orders that have already been shipped may not be cancellable. Contact support with your order ID for assistance.",
    },
    {
      question: "How do returns work?",
      answer:
        "Return eligibility depends on the product and order. Once the return system is connected, eligible orders will show a return option directly inside your order details.",
    },
    {
      question: "Which payment methods are available?",
      answer:
        "The current UI supports Cash on Delivery. Card and UPI payment interfaces are prepared for future payment gateway integration.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Standard delivery is generally shown as 2–5 business days in the UI. Actual delivery timelines will depend on the shipping service and delivery location.",
    },
  ];

  const supportCards = [
    {
      icon: Package,
      title: "Order support",
      description:
        "Questions about an existing order, status or delivery.",
      action: "View orders",
      link: "/orders",
      tone: "bg-[#eeedff] text-[#635BFF]",
    },
    {
      icon: Truck,
      title: "Shipping help",
      description:
        "Need help understanding delivery or shipment updates?",
      action: "Learn more",
      link: "/orders",
      tone: "bg-blue-50 text-blue-600",
    },
    {
      icon: ShieldCheck,
      title: "Account & security",
      description:
        "Manage your account or get help with login issues.",
      action: "Open account",
      link: "/profile",
      tone: "bg-emerald-50 text-emerald-600",
    },
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    /*
      Later:
      POST /api/contact
    */

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      topic: "Order support",
      message: "",
    });
  };

  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="st-container pt-6 sm:pt-9 lg:pt-12">
        <div className="relative overflow-hidden rounded-[30px] bg-slate-950 px-5 py-10 shadow-2xl shadow-slate-900/10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-600/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/75 backdrop-blur">
                <MessageCircle
                  size={12}
                  className="text-indigo-300"
                />

                ShopTech Support
              </div>

              <h1 className="mt-5 max-w-2xl font-display text-[40px] font-bold leading-[0.96] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                Need a hand?
                <br />
                <span className="text-indigo-300">
                  We're here.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                Get help with orders, delivery, your account or anything else
                you're trying to figure out.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[10px] font-semibold text-slate-300">
                  <Clock3 size={13} />
                  Support hours: 9 AM – 6 PM
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[10px] font-semibold text-slate-300">
                  <ShieldCheck size={13} />
                  Secure account support
                </div>
              </div>
            </div>

            {/* Contact cards */}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <ContactQuickCard
                icon={Mail}
                label="Email us"
                value="support@shoptech.example"
              />

              <ContactQuickCard
                icon={Phone}
                label="Call support"
                value="+91 90000 00000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          QUICK SUPPORT OPTIONS
      ===================================================== */}

      <section className="st-container st-section pb-0">
        <div className="grid gap-3 md:grid-cols-3">
          {supportCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                to={card.link}
                className="group rounded-[22px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_35px_rgba(16,24,40,0.08)] sm:p-6"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.tone}`}
                >
                  <Icon size={19} />
                </div>

                <h2 className="mt-5 font-display text-base font-bold tracking-[-0.02em] text-slate-950">
                  {card.title}
                </h2>

                <p className="mt-2 text-xs leading-6 text-slate-400">
                  {card.description}
                </p>

                <div className="mt-5 flex items-center gap-1.5 text-[10px] font-bold text-[#635BFF]">
                  {card.action}

                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          CONTACT FORM + FAQ
      ===================================================== */}

      <section className="st-container st-section">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* =================================================
              CONTACT FORM
          ================================================= */}

          <section className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-7">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#635BFF]">
                Send a message
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-slate-950">
                Tell us what you need.
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                Give us a little context and we'll know where to start.
              </p>
            </div>

            {submitted && (
              <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3">
                <div className="text-xs font-bold text-emerald-700">
                  Message received.
                </div>

                <div className="mt-1 text-[10px] leading-5 text-emerald-600">
                  This is currently a UI-only form. Backend submission will be
                  connected later.
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-6 space-y-4"
            >
              <ContactInput
                label="Your name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />

              <ContactInput
                label="Email address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                type="email"
              />

              <label className="block">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  What can we help with?
                </span>

                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition focus:border-[#635BFF]/40 focus:ring-4 focus:ring-[#635BFF]/10"
                >
                  <option>
                    Order support
                  </option>
                  <option>
                    Delivery support
                  </option>
                  <option>
                    Return / refund
                  </option>
                  <option>
                    Account support
                  </option>
                  <option>
                    Product question
                  </option>
                  <option>
                    Something else
                  </option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                  Message
                </span>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Describe what you need help with..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:ring-4 focus:ring-[#635BFF]/10"
                />
              </label>

              <button
                type="submit"
                className="st-btn-primary w-full sm:w-auto"
              >
                Send message
                <ArrowRight size={15} />
              </button>
            </form>
          </section>

          {/* =================================================
              FAQ
          ================================================= */}

          <section className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.04)] sm:p-7">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#635BFF]">
                Frequently asked
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-slate-950">
                Quick answers.
              </h2>

              <p className="mt-2 text-xs leading-6 text-slate-400">
                Some of the most common things shoppers ask us.
              </p>
            </div>

            <div className="mt-6 divide-y divide-slate-100">
              {faqs.map((faq, index) => {
                const open =
                  faqOpen === index;

                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() =>
                        setFaqOpen(
                          open ? -1 : index
                        )
                      }
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span
                        className={`text-sm font-bold transition ${
                          open
                            ? "text-[#635BFF]"
                            : "text-slate-800"
                        }`}
                      >
                        {faq.question}
                      </span>

                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-slate-400 transition-transform ${
                          open
                            ? "rotate-180 text-[#635BFF]"
                            : ""
                        }`}
                      />
                    </button>

                    {open && (
                      <div className="pb-4 pr-7 text-xs leading-6 text-slate-400">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#635BFF] shadow-sm">
                  <Search size={16} />
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-800">
                    Still can't find your answer?
                  </div>

                  <div className="mt-0.5 text-[10px] text-slate-400">
                    Send us a message and we'll take a look.
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="st-container pb-20">
        <div className="overflow-hidden rounded-[26px] bg-[#eeedff] p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-display text-lg font-bold tracking-[-0.03em] text-slate-950">
                Want to keep shopping?
              </div>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Your next favorite product might be closer than you think.
              </p>
            </div>

            <Link
              to="/shop"
              className="st-btn-primary w-fit"
            >
              Explore ShopTech
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/* =========================================================
   QUICK CONTACT CARD
========================================================= */

const ContactQuickCard = ({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
        <Icon size={16} />
      </div>

      <div className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-500">
        {label}
      </div>

      <div className="mt-1 break-all text-xs font-bold text-white">
        {value}
      </div>
    </div>
  );
};

/* =========================================================
   INPUT
========================================================= */

const ContactInput = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) => {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
        {label}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#635BFF]/40 focus:ring-4 focus:ring-[#635BFF]/10"
      />
    </label>
  );
};

export default Contact;