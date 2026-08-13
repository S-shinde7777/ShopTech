import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiShare2,
  FiTruck,
  FiRefreshCcw,
  FiShield,
  FiMinus,
  FiPlus,
  FiStar,
} from "react-icons/fi";

const ProductDetails = () => {
    const images = [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900",
    ];

    
    const sizes = ["7", "8", "9", "10", "11"];
    
    const colors = [
      "#000000",
      "#2563EB",
      "#DC2626",
      "#22C55E",
    ];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState("9");
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [qty, setQty] = useState(1);

    



  return <>
   <section className="bg-slate-50 min-h-screen py-12">

      <div className="max-w-7xl mx-auto px-6">

        {/* Breadcrumb */}

        <p className="text-sm text-gray-500 mb-8">
          Home / Shoes / Nike / Air Max 270
        </p>

        <div className="grid lg:grid-cols-2 gap-14">

          {/* LEFT */}

          <div className="flex gap-5">

            {/* Thumbnails */}

            <div className="flex flex-col gap-4">

              {images.map((img) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(img)}
                  className={`rounded-2xl overflow-hidden border-2 ${
                    selectedImage === img
                      ? "border-indigo-600"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-24 h-24 object-cover"
                  />
                </button>
              ))}

            </div>

            {/* Main Image */}

            <div className="flex-1 bg-white rounded-3xl shadow-lg p-8">

              <img
                src={selectedImage}
                alt=""
                className="w-full h-[550px] object-contain hover:scale-105 duration-500"
              />

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold">
              BEST SELLER
            </span>

            <h1 className="text-5xl font-bold mt-5">
              Nike Air Max 270
            </h1>

            <div className="flex items-center gap-4 mt-5">

              <div className="flex text-yellow-400">
                <FiStar fill="currentColor" />
                <FiStar fill="currentColor" />
                <FiStar fill="currentColor" />
                <FiStar fill="currentColor" />
                <FiStar fill="currentColor" />
              </div>

              <span className="font-medium">
                4.9 (248 Reviews)
              </span>

            </div>

            <div className="flex items-center gap-4 mt-7">

              <span className="text-4xl font-bold text-indigo-600">
                ₹2,999
              </span>

              <span className="line-through text-2xl text-gray-400">
                ₹4,999
              </span>

              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full">
                40% OFF
              </span>

            </div>

            <p className="text-gray-600 leading-8 mt-8">
              Designed for maximum comfort and everyday performance.
              Lightweight cushioning, breathable upper mesh and premium
              finish make it the perfect sneaker for every occasion.
            </p>

            {/* Size */}

            <div className="mt-10">

              <h3 className="font-bold text-lg mb-4">
                Select Size
              </h3>

              <div className="flex gap-3">

                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-xl border font-semibold transition ${
                      selectedSize === size
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white hover:border-indigo-600"
                    }`}
                  >
                    {size}
                  </button>
                ))}

              </div>

            </div>

            {/* Color */}

            <div className="mt-10">

              <h3 className="font-bold text-lg mb-4">
                Select Color
              </h3>

              <div className="flex gap-4">

                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-10 h-10 rounded-full border-4 ${
                      selectedColor === color
                        ? "border-indigo-600"
                        : "border-white"
                    }`}
                  />
                ))}

              </div>

            </div>

            {/* Quantity */}

            <div className="mt-10">

              <h3 className="font-bold text-lg mb-4">
                Quantity
              </h3>

              <div className="flex items-center gap-5">

                <div className="flex items-center bg-white rounded-xl shadow">

                  <button
                    onClick={() => qty > 1 && setQty(qty - 1)}
                    className="p-4"
                  >
                    <FiMinus />
                  </button>

                  <span className="px-5 font-bold">
                    {qty}
                  </span>

                  <button
                    onClick={() => setQty(qty + 1)}
                    className="p-4"
                  >
                    <FiPlus />
                  </button>

                </div>

              </div>

            </div>

            {/* Buttons */}

            <div className="grid grid-cols-2 gap-4 mt-10">

              <Link to="/cart" className="bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-semibold transition text-center flex items-center justify-center">
                Add To Cart
              </Link>

              <Link to="/cart" className="bg-gray-900 hover:bg-black text-white py-4 rounded-2xl font-semibold transition text-center flex items-center justify-center">
                Buy Now
              </Link>

            </div>

            <div className="flex gap-4 mt-5">

              <button className="flex-1 border rounded-xl py-3 hover:bg-gray-100 transition flex justify-center items-center gap-2">
                <FiHeart />
                Wishlist
              </button>

              <button className="flex-1 border rounded-xl py-3 hover:bg-gray-100 transition flex justify-center items-center gap-2">
                <FiShare2 />
                Share
              </button>

            </div>

            {/* Services */}

            <div className="bg-white rounded-3xl shadow-lg p-6 mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <FiTruck className="text-indigo-600 text-2xl" />
                <div>
                  <h4 className="font-semibold">
                    Free Delivery
                  </h4>
                  <p className="text-gray-500 text-sm">
                    Free shipping on orders above ₹999
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiRefreshCcw className="text-indigo-600 text-2xl" />
                <div>
                  <h4 className="font-semibold">
                    Easy Returns
                  </h4>
                  <p className="text-gray-500 text-sm">
                    7 Days Return Policy
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <FiShield className="text-indigo-600 text-2xl" />
                <div>
                  <h4 className="font-semibold">
                    Secure Payment
                  </h4>
                  <p className="text-gray-500 text-sm">
                    100% Secure Checkout
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  </>
}

export default ProductDetails
