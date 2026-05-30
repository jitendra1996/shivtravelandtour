import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  /** Omit on the current page (last item). */
  href?: string;
};

type Props = {
  items: BreadcrumbItem[];
  className?: string;
  /** Use on dark hero backgrounds */
  tone?: "default" | "light";
};

export function SiteBreadcrumbs({ items, className = "", tone = "default" }: Props) {
  if (!items.length) return null;

  const isLight = tone === "light";
  const separator = isLight ? "text-white/40" : "text-slate-300";
  const linkClass = isLight
    ? "text-white/80 underline-offset-4 transition hover:text-white hover:underline"
    : "text-blue-800 decoration-blue-300 underline-offset-4 transition hover:text-blue-950 hover:underline";
  const currentClass = isLight ? "font-medium text-white" : "font-medium text-slate-900";
  const mutedClass = isLight ? "text-white/70" : "text-slate-600";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          const showLink = Boolean(item.href) && !isLast;

          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 ? (
                <span className={`select-none ${separator}`} aria-hidden>
                  /
                </span>
              ) : null}
              {showLink ? (
                <Link href={item.href!} className={linkClass}>
                  {item.label}
                </Link>
              ) : (
                <span
                  className={isLast ? currentClass : mutedClass}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

