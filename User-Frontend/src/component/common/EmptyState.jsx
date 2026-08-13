import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  Package,
  SearchX,
  Inbox,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  cart: ShoppingBag,
  wishlist: Heart,
  orders: Package,
  search: SearchX,
  default: Inbox,
};

const EmptyState = ({
  type = "default",
  icon,
  title = "Nothing here yet",
  description = "There is nothing to show right now.",
  actionText,
  actionLink,
  action,
  compact = false,
}) => {
  const Icon = icon || iconMap[type] || iconMap.default;

  return (
    <div
      className={`flex w-full flex-col items-center justify-center text-center ${
        compact ? "py-12" : "min-h-[420px] py-16"
      }`}
    >
      {/* Icon */}

      <div
        className={`relative flex items-center justify-center rounded-[28px] bg-[#eeedff] text-[#635BFF] ${
          compact ? "h-16 w-16" : "h-20 w-20"
        }`}
      >
        <div className="absolute inset-2 rounded-[22px] border border-[#635BFF]/10" />

        <Icon
          size={compact ? 25 : 30}
          strokeWidth={1.8}
        />
      </div>

      {/* Content */}

      <div className="mt-6 max-w-md px-4">
        <h2
          className={`font-display font-bold tracking-[-0.025em] text-slate-950 ${
            compact ? "text-lg" : "text-xl md:text-2xl"
          }`}
        >
          {title}
        </h2>

        <p
          className={`mx-auto mt-2 max-w-sm leading-6 text-slate-400 ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          {description}
        </p>
      </div>

      {/* Action */}

      {(actionText && actionLink) || action ? (
        <div className="mt-6">
          {action ? (
            <button
              type="button"
              onClick={action}
              className="st-btn-primary"
            >
              {actionText}

              <ArrowRight size={15} />
            </button>
          ) : (
            <Link
              to={actionLink}
              className="st-btn-primary"
            >
              {actionText}

              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default EmptyState;