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

const categories = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest gadgets & devices",
    icon: Smartphone,
    productCount: 248,
    gradient: "from-blue-500/15 to-cyan-500/10",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },

  {
    id: "computers",
    name: "Computers",
    description: "Laptops & accessories",
    icon: Laptop,
    productCount: 186,
    gradient: "from-violet-500/15 to-purple-500/10",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },

  {
    id: "gaming",
    name: "Gaming",
    description: "Level up your setup",
    icon: Gamepad2,
    productCount: 124,
    gradient: "from-fuchsia-500/15 to-pink-500/10",
    iconBg: "bg-fuchsia-50",
    iconColor: "text-fuchsia-600",
  },

  {
    id: "wearables",
    name: "Wearables",
    description: "Smart watches & more",
    icon: Watch,
    productCount: 96,
    gradient: "from-emerald-500/15 to-green-500/10",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },

  {
    id: "fashion",
    name: "Fashion",
    description: "Style for every day",
    icon: Shirt,
    productCount: 352,
    gradient: "from-orange-500/15 to-amber-500/10",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },

  {
    id: "footwear",
    name: "Footwear",
    description: "Step into your style",
    icon: Footprints,
    productCount: 214,
    gradient: "from-red-500/15 to-rose-500/10",
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },

  {
    id: "home",
    name: "Home",
    description: "Make your space better",
    icon: Home,
    productCount: 178,
    gradient: "from-teal-500/15 to-cyan-500/10",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },

  {
    id: "bags",
    name: "Bags",
    description: "Carry your world",
    icon: ShoppingBag,
    productCount: 142,
    gradient: "from-indigo-500/15 to-blue-500/10",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
];

export default categories;