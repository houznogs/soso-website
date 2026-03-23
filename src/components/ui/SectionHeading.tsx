import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const alignmentClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignmentClass} ${className ?? ""}`}>
      <h2 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
