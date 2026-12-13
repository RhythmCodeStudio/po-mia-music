// import from vercel
import { track } from "@vercel/analytics";

export default function IconLink({
  href,
  icon: Icon,
  size,
  label,
  showLabel,
  className,
  labelClassName,
  title
}: {
  href: string;
   icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  size: number;
  showLabel?: boolean;
  className?: string;
  labelClassName?: string;
  title?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col relative"
      aria-label={label}
      onClick={() => {
        track("contact icon link clicked", { name: `${label}` });
      }}
      title={title}
    >
        <span className="absolute top-1/2 left-1/2 size-12 -translate-1/2 pointer-fine:hidden"></span>
      <Icon
      aria-hidden="true"
        size={size}
        className={`${className} md:hover:scale-110 md:active:scale-95 transition transform duration-200 ease-in-out`}
      />
      {/* Screen reader only text for accessibility */}
      <span
        className={`${showLabel ? "ml-2" : "sr-only"} ${labelClassName ?? ""}`}>
        {label}
      </span>
    </a>
  );
}
