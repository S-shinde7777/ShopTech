import { LoaderCircle } from "lucide-react";

const Loader = ({
  size = "md",
  text,
  fullScreen = false,
  className = "",
}) => {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 34,
    xl: 44,
  };

  const spinnerSize = sizes[size] || sizes.md;

  if (fullScreen) {
    return (
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm ${className}`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eeedff] text-[#635BFF]">
            <LoaderCircle
              size={spinnerSize}
              strokeWidth={2.2}
              className="animate-spin"
            />
          </div>

          {text && (
            <span className="text-sm font-semibold text-slate-500">
              {text}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center ${
        text ? "gap-2.5" : ""
      } ${className}`}
    >
      <LoaderCircle
        size={spinnerSize}
        strokeWidth={2.2}
        className="animate-spin text-[#635BFF]"
      />

      {text && (
        <span className="text-sm font-semibold text-slate-500">
          {text}
        </span>
      )}
    </div>
  );
};

export default Loader;