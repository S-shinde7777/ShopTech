import { Star } from "lucide-react";

const Rating = ({
  value = 0,
  reviews,
  size = 14,
  showValue = true,
  showReviews = true,
  className = "",
}) => {
  const safeValue = Math.max(0, Math.min(5, Number(value) || 0));

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const starNumber = index + 1;

          const fillPercentage =
            safeValue >= starNumber
              ? 100
              : safeValue > index
                ? Math.round((safeValue - index) * 100)
                : 0;

          return (
            <span
              key={starNumber}
              className="relative inline-flex"
              style={{
                width: size,
                height: size,
              }}
            >
              {/* Empty star */}

              <Star
                size={size}
                strokeWidth={1.8}
                className="absolute inset-0 text-slate-200"
                fill="currentColor"
              />

              {/* Filled portion */}

              {fillPercentage > 0 && (
                <span
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{
                    width: `${fillPercentage}%`,
                  }}
                >
                  <Star
                    size={size}
                    strokeWidth={1.8}
                    className="text-amber-400"
                    fill="currentColor"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>

      {showValue && (
        <span className="text-xs font-bold text-slate-700">
          {safeValue.toFixed(1)}
        </span>
      )}

      {showReviews && reviews !== undefined && (
        <span className="text-xs font-medium text-slate-400">
          ({Number(reviews).toLocaleString()})
        </span>
      )}
    </div>
  );
};

export default Rating;