import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchCategories, normalizeCategory } from "../../utils/backendAdapter";
import SectionHeader from "../common/SectionHeader";

const CategoryStrip = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data.map((category, index) => normalizeCategory(category, index)));
      } catch (error) {
        console.error("Failed to load categories:", error);
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  return (
    <section className="st-container st-section">
      <SectionHeader
        eyebrow="Browse categories"
        title="Find your next favorite"
        description="Explore products by category and discover things worth bringing home."
        actionText="View all"
        actionLink="/categories"
      />

      {/* =====================================================
          MOBILE / TABLET HORIZONTAL SCROLL
      ===================================================== */}

      <div className="st-horizontal-scroll pb-2 lg:hidden">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="group w-[155px] rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.04)] transition active:scale-[0.98] sm:w-[180px]"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.iconBg} ${category.iconColor} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={22} strokeWidth={2} />
              </div>

              <div className="mt-5">
                <h3 className="font-display text-sm font-bold tracking-[-0.02em] text-slate-900">
                  {category.name}
                </h3>

                <p className="mt-1 line-clamp-1 text-[11px] font-medium text-slate-400">
                  {category.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">
                  {category.productCount} products
                </span>

                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 text-slate-400 transition group-hover:bg-[#eeedff] group-hover:text-[#635BFF]">
                  <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* =====================================================
          DESKTOP GRID
      ===================================================== */}

      <div className="hidden grid-cols-4 gap-4 lg:grid xl:grid-cols-8">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="group flex min-h-[175px] flex-col rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.04)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_16px_35px_rgba(16,24,40,0.08)]"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.iconBg} ${category.iconColor} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={22} strokeWidth={2} />
              </div>

              <div className="mt-auto pt-7">
                <h3 className="font-display text-sm font-bold tracking-[-0.02em] text-slate-900">
                  {category.name}
                </h3>

                <p className="mt-1 line-clamp-1 text-[10px] font-medium text-slate-400">
                  {category.description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-slate-400">
                    {category.productCount} products
                  </span>

                  <ArrowRight
                    size={14}
                    className="text-slate-300 transition duration-300 group-hover:translate-x-1 group-hover:text-[#635BFF]"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryStrip;