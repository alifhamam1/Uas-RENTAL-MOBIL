// ============================================================================
// src/components/ui/pagination/PaginationBar.jsx
// Reusable pagination (no external UI dependency)
// ============================================================================
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function getPageList(current, total, delta = 1) {
  const range = [];
  const result = [];
  let last;

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      range.push(i);
    }
  }
  for (const p of range) {
    if (last) {
      if (p - last === 2) result.push(last + 1);
      else if (p - last > 2) result.push("...");
    }
    result.push(p);
    last = p;
  }
  return result;
}

export const PaginationBar = ({
  page,
  totalPages,
  onChange,
  className = "",
}) => {
  if (!totalPages || totalPages < 2) return null;
  const pages = getPageList(page, totalPages, 1);

  return (
    <nav
      className={`mt-10 ${className}`}
      role="navigation"
      aria-label="Pagination"
    >
      <ul className="flex items-center justify-center gap-1">
        <li>
          <button
            type="button"
            onClick={() => onChange(Math.max(1, page - 1))}
            disabled={page <= 1}
            aria-label="Sebelumnya"
            className={`inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm ${
              page <= 1 ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </li>

        {pages.map((p, i) => (
          <li key={typeof p === "number" ? p : `dots-${i}`}>
            {p === "..." ? (
              <span className="inline-flex h-10 min-w-10 items-center justify-center px-1 text-sm text-muted-foreground">
                ...
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onChange(p)}
                className={`inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm ${
                  p === page ? "bg-primary text-primary-foreground" : ""
                }`}
                aria-current={p === page ? "page" : undefined}
              >
                {p}
              </button>
            )}
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={() => onChange(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            aria-label="Berikutnya"
            className={`inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm ${
              page >= totalPages ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </li>
      </ul>
    </nav>
  );
};
