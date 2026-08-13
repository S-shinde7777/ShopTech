import { Minus, Plus } from "lucide-react";

const QuantitySelector = ({
  value = 1,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  disabled = false,
}) => {
  const quantity = Number(value) || min;

  const decrease = () => {
    if (disabled) return;

    const nextValue = Math.max(min, quantity - 1);

    if (onChange) {
      onChange(nextValue);
    }
  };

  const increase = () => {
    if (disabled) return;

    const nextValue = Math.min(max, quantity + 1);

    if (onChange) {
      onChange(nextValue);
    }
  };

  const sizeClasses = {
    sm: {
      wrapper: "h-9",
      button: "h-9 w-9",
      icon: 14,
      value: "min-w-8 text-xs",
    },

    md: {
      wrapper: "h-11",
      button: "h-11 w-11",
      icon: 16,
      value: "min-w-10 text-sm",
    },

    lg: {
      wrapper: "h-12",
      button: "h-12 w-12",
      icon: 18,
      value: "min-w-12 text-sm",
    },
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div
      className={`inline-flex items-center rounded-xl border border-slate-200 bg-white ${currentSize.wrapper} ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <button
        type="button"
        onClick={decrease}
        disabled={disabled || quantity <= min}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center rounded-l-xl text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-30 ${currentSize.button}`}
      >
        <Minus size={currentSize.icon} strokeWidth={2.2} />
      </button>

      <span
        className={`flex h-full items-center justify-center font-bold text-slate-900 ${currentSize.value}`}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={increase}
        disabled={disabled || quantity >= max}
        aria-label="Increase quantity"
        className={`flex items-center justify-center rounded-r-xl text-slate-600 transition hover:bg-slate-50 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-30 ${currentSize.button}`}
      >
        <Plus size={currentSize.icon} strokeWidth={2.2} />
      </button>
    </div>
  );
};

export default QuantitySelector;