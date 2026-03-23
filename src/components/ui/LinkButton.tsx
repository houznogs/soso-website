import Link from "next/link";

interface LinkButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
}

export function LinkButton({
  href,
  label,
  variant = "primary",
}: LinkButtonProps) {
  const className =
    variant === "primary"
      ? "rounded-2xl bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
      : "rounded-2xl border border-gray-300 bg-white px-6 py-3 text-base font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2";

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
