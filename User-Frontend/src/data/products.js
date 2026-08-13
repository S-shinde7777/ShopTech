const products = [
  {
    id: "p001",
    productName: "Sony WH-1000XM5",
    productImage:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Industry-leading wireless noise cancelling headphones with immersive sound and all-day comfort.",
    productPrice: 29999,
    CategoriesId: "electronics",
    categoryName: "Electronics",
    brand: "Sony",
    rating: 4.8,
    reviews: 1248,
    stock: 18,
    badge: "Best Seller",
    oldPrice: 34999,
    discount: 14,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p002",
    productName: "Apple AirPods Pro 2",
    productImage:
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Premium wireless earbuds with active noise cancellation, adaptive audio and USB-C charging.",
    productPrice: 24999,
    CategoriesId: "electronics",
    categoryName: "Electronics",
    brand: "Apple",
    rating: 4.9,
    reviews: 2156,
    stock: 25,
    badge: "Popular",
    oldPrice: 26999,
    discount: 7,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p003",
    productName: "Apple Watch Series 10",
    productImage:
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "A powerful smartwatch with advanced health features, brilliant display and sleek design.",
    productPrice: 46999,
    CategoriesId: "wearables",
    categoryName: "Wearables",
    brand: "Apple",
    rating: 4.7,
    reviews: 874,
    stock: 11,
    badge: "New",
    oldPrice: 49999,
    discount: 6,
    isFeatured: true,
    isTrending: false,
  },

  {
    id: "p004",
    productName: "Samsung Galaxy Buds3 Pro",
    productImage:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "High-resolution wireless earbuds with intelligent ANC and premium studio-quality sound.",
    productPrice: 17999,
    CategoriesId: "electronics",
    categoryName: "Electronics",
    brand: "Samsung",
    rating: 4.6,
    reviews: 632,
    stock: 32,
    badge: "Trending",
    oldPrice: 21999,
    discount: 18,
    isFeatured: false,
    isTrending: true,
  },

  {
    id: "p005",
    productName: "Nike Air Max 270",
    productImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Iconic everyday sneakers with responsive cushioning and a bold modern silhouette.",
    productPrice: 11999,
    CategoriesId: "footwear",
    categoryName: "Footwear",
    brand: "Nike",
    rating: 4.7,
    reviews: 945,
    stock: 20,
    badge: "Hot Deal",
    oldPrice: 14999,
    discount: 20,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p006",
    productName: "Adidas Ultraboost Light",
    productImage:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Lightweight performance running shoes designed for responsive comfort and everyday movement.",
    productPrice: 10999,
    CategoriesId: "footwear",
    categoryName: "Footwear",
    brand: "Adidas",
    rating: 4.5,
    reviews: 512,
    stock: 14,
    badge: "Sale",
    oldPrice: 13999,
    discount: 21,
    isFeatured: false,
    isTrending: true,
  },

  {
    id: "p007",
    productName: "Ray-Ban Aviator Classic",
    productImage:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "The timeless aviator silhouette with premium lenses and iconic Ray-Ban styling.",
    productPrice: 8999,
    CategoriesId: "fashion",
    categoryName: "Fashion",
    brand: "Ray-Ban",
    rating: 4.6,
    reviews: 328,
    stock: 17,
    badge: "Classic",
    oldPrice: 10999,
    discount: 18,
    isFeatured: false,
    isTrending: true,
  },

  {
    id: "p008",
    productName: "Levi's 511 Slim Jeans",
    productImage:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Modern slim-fit jeans crafted for everyday comfort with a timeless denim finish.",
    productPrice: 2999,
    CategoriesId: "fashion",
    categoryName: "Fashion",
    brand: "Levi's",
    rating: 4.5,
    reviews: 721,
    stock: 45,
    badge: "Everyday Pick",
    oldPrice: 3999,
    discount: 25,
    isFeatured: false,
    isTrending: false,
  },

  {
    id: "p009",
    productName: "Nike Everyday Crew Socks",
    productImage:
      "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Comfortable everyday crew socks with breathable fabric and a secure fit.",
    productPrice: 799,
    CategoriesId: "fashion",
    categoryName: "Fashion",
    brand: "Nike",
    rating: 4.4,
    reviews: 386,
    stock: 80,
    badge: "Value Pick",
    oldPrice: 999,
    discount: 20,
    isFeatured: false,
    isTrending: false,
  },

  {
    id: "p010",
    productName: "JBL Charge 5",
    productImage:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Portable waterproof Bluetooth speaker with powerful sound and impressive battery life.",
    productPrice: 13999,
    CategoriesId: "electronics",
    categoryName: "Electronics",
    brand: "JBL",
    rating: 4.8,
    reviews: 1164,
    stock: 22,
    badge: "Best Seller",
    oldPrice: 15999,
    discount: 12,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p011",
    productName: "Logitech MX Master 3S",
    productImage:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Premium wireless mouse engineered for productivity with precision tracking and silent clicks.",
    productPrice: 8999,
    CategoriesId: "computers",
    categoryName: "Computers",
    brand: "Logitech",
    rating: 4.8,
    reviews: 845,
    stock: 16,
    badge: "Pro Choice",
    oldPrice: 9999,
    discount: 10,
    isFeatured: true,
    isTrending: false,
  },

  {
    id: "p012",
    productName: "Mechanical RGB Gaming Keyboard",
    productImage:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Compact mechanical gaming keyboard with RGB lighting and responsive switches.",
    productPrice: 4499,
    CategoriesId: "gaming",
    categoryName: "Gaming",
    brand: "ShopTech",
    rating: 4.6,
    reviews: 492,
    stock: 29,
    badge: "Gaming",
    oldPrice: 5999,
    discount: 25,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p013",
    productName: "PlayStation 5 DualSense",
    productImage:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Next-generation wireless controller featuring adaptive triggers and immersive haptic feedback.",
    productPrice: 5999,
    CategoriesId: "gaming",
    categoryName: "Gaming",
    brand: "Sony",
    rating: 4.9,
    reviews: 1834,
    stock: 13,
    badge: "Gamer Favorite",
    oldPrice: 6499,
    discount: 8,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p014",
    productName: "Minimal Ceramic Table Lamp",
    productImage:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Minimal modern table lamp designed to add warm ambient lighting to your space.",
    productPrice: 2499,
    CategoriesId: "home",
    categoryName: "Home",
    brand: "ShopTech Home",
    rating: 4.5,
    reviews: 194,
    stock: 34,
    badge: "New Arrival",
    oldPrice: 2999,
    discount: 17,
    isFeatured: false,
    isTrending: true,
  },

  {
    id: "p015",
    productName: "Premium Urban Backpack",
    productImage:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Water-resistant everyday backpack with laptop protection and smart storage compartments.",
    productPrice: 3499,
    CategoriesId: "bags",
    categoryName: "Bags",
    brand: "ShopTech",
    rating: 4.7,
    reviews: 417,
    stock: 27,
    badge: "Editor's Pick",
    oldPrice: 4499,
    discount: 22,
    isFeatured: true,
    isTrending: true,
  },

  {
    id: "p016",
    productName: "Smart LED Desk Setup Light",
    productImage:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85",
    productDescription:
      "Modern smart desk lighting designed for workspaces, gaming setups and creative studios.",
    productPrice: 2999,
    CategoriesId: "home",
    categoryName: "Home",
    brand: "ShopTech",
    rating: 4.4,
    reviews: 261,
    stock: 21,
    badge: "Workspace",
    oldPrice: 3999,
    discount: 25,
    isFeatured: false,
    isTrending: true,
  },
];

export default products;