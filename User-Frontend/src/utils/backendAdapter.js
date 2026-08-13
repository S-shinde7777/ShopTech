import {
  Smartphone,
  Laptop,
  Gamepad2,
  Watch,
  Shirt,
  Footprints,
  Home,
  ShoppingBag,
} from "lucide-react";

const API_BASE_URL = "http://localhost:5000";

const fallbackCategoryIcons = [
  Smartphone,
  Laptop,
  Gamepad2,
  Watch,
  Shirt,
  Footprints,
  Home,
  ShoppingBag,
];

const fallbackGradients = [
  "from-blue-500/15 to-cyan-500/10",
  "from-violet-500/15 to-purple-500/10",
  "from-fuchsia-500/15 to-pink-500/10",
  "from-emerald-500/15 to-green-500/10",
  "from-orange-500/15 to-amber-500/10",
  "from-red-500/15 to-rose-500/10",
  "from-teal-500/15 to-cyan-500/10",
  "from-indigo-500/15 to-blue-500/10",
];

const fallbackBannerBackgrounds = [
  "from-slate-950 via-slate-900 to-indigo-950",
  "from-violet-950 via-purple-950 to-slate-950",
  "from-zinc-950 via-slate-900 to-purple-950",
  "from-indigo-600 to-violet-700",
  "from-slate-800 to-slate-950",
  "from-fuchsia-700 to-purple-900",
];

const toNumber = (value, fallback = 0) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const apiFetch = async (url) => {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

export const normalizeCategory = (category, index = 0) => {
  const id = category._id || category.id || `category-${index}`;
  const name = category.CategoriesName || category.name || `Category ${index + 1}`;
  const description = category.Description || category.description || "Shop featured products";
  const image = category.CategoriesImage || category.image || "";

  return {
    ...category,
    id,
    name,
    description,
    image,
    icon: category.icon || fallbackCategoryIcons[index % fallbackCategoryIcons.length],
    productCount: toNumber(category.productCount, 0),
    gradient: category.gradient || fallbackGradients[index % fallbackGradients.length],
    iconBg: category.iconBg || "bg-slate-100",
    iconColor: category.iconColor || "text-slate-700",
  };
};

export const normalizeProduct = (product, index = 0) => {
  const categoryData = product.CategoriesId && typeof product.CategoriesId === "object" ? product.CategoriesId : null;
  const price = toNumber(product.productPrice, 0);
  const oldPriceValue = product.oldPrice ? toNumber(product.oldPrice, price) : price;
  const computedOldPrice = oldPriceValue > price ? oldPriceValue : price * 1.12;
  const rawDiscount = product.discount !== undefined ? toNumber(product.discount, 0) : Math.round(((computedOldPrice - price) / computedOldPrice) * 100);
  const calculatedDiscount = rawDiscount > 0 ? rawDiscount : 0;
  const categoryId = categoryData?._id || product.CategoriesId || `category-${index}`;
  const categoryName = categoryData?.CategoriesName || product.categoryName || "General";
  const productId = product._id || product.id || `product-${index}`;

  return {
    ...product,
    id: productId,
    productName: product.productName || "Unnamed product",
    productImage: product.productImage || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    productDescription: product.productDescription || "Premium product from ShopTech.",
    productPrice: price,
    oldPrice: computedOldPrice,
    discount: calculatedDiscount,
    CategoriesId: categoryId,
    categoryName,
    brand: product.brand || "ShopTech",
    rating: toNumber(product.rating, 4.5),
    reviews: toNumber(product.reviews, 120),
    stock: toNumber(product.stock, 20),
    badge: product.badge || (calculatedDiscount > 0 ? "Deal" : "New"),
    isFeatured: Boolean(product.isFeatured ?? index < 6),
    isTrending: Boolean(product.isTrending ?? index < 4),
  };
};

export const normalizeBanner = (banner, index = 0) => {
  const title = banner.BannerName || banner.title || `Featured collection ${index + 1}`;
  const image = banner.BannerImage || banner.image || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=90";
  const description = banner.description || "Explore the latest best picks from ShopTech.";

  return {
    ...banner,
    id: banner._id || banner.id || `banner-${index}`,
    type: banner.type || "hero",
    eyebrow: banner.eyebrow || "ShopTech",
    title,
    highlight: banner.highlight || "Fresh picks",
    description,
    buttonText: banner.buttonText || "Shop now",
    buttonLink: banner.buttonLink || "/shop",
    secondaryText: banner.secondaryText || "Explore more",
    secondaryLink: banner.secondaryLink || "/offers",
    image,
    background: banner.background || fallbackBannerBackgrounds[index % fallbackBannerBackgrounds.length],
    accent: banner.accent || "indigo",
  };
};

export const fetchProducts = async () => {
  const data = await apiFetch("/api/products/get");
  const list = Array.isArray(data) ? data : data.products || data.data || [];
  return list.map((product, index) => normalizeProduct(product, index));
};

export const fetchCategories = async () => {
  const data = await apiFetch("/api/categories/get");
  const list = Array.isArray(data) ? data : data.categories || data.data || [];
  return list.map((category, index) => normalizeCategory(category, index));
};

export const fetchBanners = async () => {
  const data = await apiFetch("/api/banner/getBanner");
  const list = Array.isArray(data) ? data : data.banners || data.data || [];
  return list.map((banner, index) => normalizeBanner(banner, index));
};

export const fetchHeroBanners = async () => {
  const banners = await fetchBanners();
  return banners.filter((banner) => banner.type === "hero" || banner.type !== "promo");
};

export const fetchPromoBanners = async () => {
  const banners = await fetchBanners();
  return banners.filter((banner) => banner.type === "promo");
};
