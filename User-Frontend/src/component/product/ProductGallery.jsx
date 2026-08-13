import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

const ProductGallery = ({
  product,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!product) return null;

  const {
    productName,
    productImage,
    images,
  } = product;

  /*
    Backend currently has productImage as a single string.
    The `images` array is optional and can be added later.

    So both structures work:

    productImage: "image.jpg"

    OR

    images: [
      "image1.jpg",
      "image2.jpg",
      "image3.jpg"
    ]
  */

  const galleryImages =
    Array.isArray(images) && images.length > 0
      ? images
      : [productImage];

  const activeImage =
    galleryImages[activeIndex] || galleryImages[0];

  const goPrevious = () => {
    setActiveIndex((current) =>
      current === 0
        ? galleryImages.length - 1
        : current - 1
    );
  };

  const goNext = () => {
    setActiveIndex((current) =>
      current === galleryImages.length - 1
        ? 0
        : current + 1
    );
  };

  useEffect(() => {
    document.body.style.overflow = lightboxOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <>
      <div className="w-full">
        {/* =====================================================
            MAIN IMAGE
        ===================================================== */}

        <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white">
          <div className="st-product-image aspect-square w-full sm:aspect-[1.05] lg:aspect-square">
            <img
              src={activeImage}
              alt={productName}
              className="h-full w-full cursor-zoom-in object-contain p-5 sm:p-8 lg:p-10"
              onClick={() => setLightboxOpen(true)}
            />
          </div>

          {/* Expand */}

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="View product image"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-500 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-950"
          >
            <Maximize2 size={17} />
          </button>

          {/* Previous */}

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrevious}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-950"
              >
                <ChevronLeft size={19} />
              </button>

              {/* Next */}

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-slate-950"
              >
                <ChevronRight size={19} />
              </button>
            </>
          )}

          {/* Image counter */}

          {galleryImages.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-slate-950/75 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur">
              {activeIndex + 1} / {galleryImages.length}
            </div>
          )}
        </div>

        {/* =====================================================
            THUMBNAILS
        ===================================================== */}

        {galleryImages.length > 1 && (
          <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
            {galleryImages.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View product image ${index + 1}`}
                className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl border-2 bg-white transition sm:h-[82px] sm:w-[82px] ${
                  activeIndex === index
                    ? "border-[#635BFF] shadow-md shadow-[#635BFF]/10"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <img
                  src={image}
                  alt={`${productName} ${index + 1}`}
                  className="h-full w-full object-contain p-2"
                  loading="lazy"
                />

                {activeIndex === index && (
                  <span className="absolute inset-0 rounded-[10px] bg-[#635BFF]/5" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* =======================================================
          LIGHTBOX
      ======================================================= */}

      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md">
          {/* Close */}

          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={20} />
          </button>

          {/* Previous */}

          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Image */}

          <div className="relative flex h-full w-full items-center justify-center">
            <img
              src={activeImage}
              alt={productName}
              className="max-h-[88vh] max-w-[92vw] object-contain"
            />
          </div>

          {/* Next */}

          {galleryImages.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
            >
              <ChevronRight size={22} />
            </button>
          )}

          {/* Counter */}

          {galleryImages.length > 1 && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur">
              {activeIndex + 1} / {galleryImages.length}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProductGallery;