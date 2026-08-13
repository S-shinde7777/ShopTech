import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SectionHeader = ({
  eyebrow,
  title,
  description,
  actionText,
  actionLink,
  centered = false,
}) => {
  return (
    <div
      className={`mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between ${
        centered ? "text-center md:items-center" : ""
      }`}
    >
      <div className={centered ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <div
            className={`st-section-label ${
              centered ? "justify-center" : ""
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
            {eyebrow}
          </div>
        )}

        <h2 className="st-section-title">{title}</h2>

        {description && (
          <p
            className={`st-section-description ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionText && actionLink && (
        <Link
          to={actionLink}
          className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-bold text-[#635BFF] transition hover:text-[#5148E5]"
        >
          {actionText}

          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
};

export default SectionHeader;