const banners = [
  {
    id: "banner-01",
    type: "hero",
    eyebrow: "SHOPTECH EXCLUSIVE",
    title: "Upgrade your everyday.",
    highlight: "Without overpaying.",
    description:
      "Discover carefully selected tech, fashion and lifestyle essentials at prices worth checking twice.",
    buttonText: "Shop collection",
    buttonLink: "/shop",
    secondaryText: "Explore deals",
    secondaryLink: "/offers",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1800&q=90",
    background:
      "from-slate-950 via-slate-900 to-indigo-950",
    accent: "indigo",
  },

  {
    id: "banner-02",
    type: "hero",
    eyebrow: "SMART TECH",
    title: "Your setup.",
    highlight: "Your advantage.",
    description:
      "Level up your desk, gaming station and everyday workflow with smarter gear.",
    buttonText: "Explore tech",
    buttonLink: "/shop?category=electronics",
    secondaryText: "View trending",
    secondaryLink: "/shop",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1800&q=90",
    background:
      "from-violet-950 via-purple-950 to-slate-950",
    accent: "violet",
  },

  {
    id: "banner-03",
    type: "hero",
    eyebrow: "WEEKEND DROP",
    title: "Fresh picks.",
    highlight: "Better prices.",
    description:
      "Limited-time offers across fashion, footwear, gadgets and everyday essentials.",
    buttonText: "See offers",
    buttonLink: "/offers",
    secondaryText: "Shop now",
    secondaryLink: "/shop",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=90",
    background:
      "from-zinc-950 via-slate-900 to-purple-950",
    accent: "purple",
  },

  {
    id: "sale-01",
    type: "promo",
    eyebrow: "LIMITED TIME",
    title: "Up to 40% off",
    description:
      "Selected electronics, accessories and lifestyle products.",
    buttonText: "Grab the deal",
    buttonLink: "/offers",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=90",
    background:
      "from-indigo-600 to-violet-700",
    accent: "indigo",
  },

  {
    id: "sale-02",
    type: "promo",
    eyebrow: "NEW SEASON",
    title: "Style starts here.",
    description:
      "Refresh your everyday wardrobe with handpicked fashion and footwear.",
    buttonText: "Explore fashion",
    buttonLink: "/shop?category=fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=90",
    background:
      "from-slate-800 to-slate-950",
    accent: "slate",
  },

  {
    id: "sale-03",
    type: "promo",
    eyebrow: "GAMING ZONE",
    title: "Play harder.",
    description:
      "Gaming gear built for your next level.",
    buttonText: "Shop gaming",
    buttonLink: "/shop?category=gaming",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=90",
    background:
      "from-fuchsia-700 to-purple-900",
    accent: "fuchsia",
  },
];

export const heroBanners = banners.filter(
  (banner) => banner.type === "hero"
);

export const promoBanners = banners.filter(
  (banner) => banner.type === "promo"
);

export default banners;