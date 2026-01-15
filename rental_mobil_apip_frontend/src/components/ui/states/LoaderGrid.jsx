import React from "react";

export const LoaderGrid = ({ count = 8, className = "" }) => {
  return (
    <ul
      className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <li
          key={i}
          className="overflow-hidden rounded-2xl border bg-white shadow-sm animate-pulse"
        >
          <div className="aspect-[16/9] w-full bg-gray-200/60" />
          <div className="p-5 space-y-3">
            <div className="h-4 w-2/3 rounded bg-gray-200/80" />
            <div className="h-3 w-1/3 rounded bg-gray-200/70" />
            <div className="mt-2 flex flex-wrap gap-2">
              <div className="h-6 w-20 rounded-full bg-gray-200/60" />
              <div className="h-6 w-24 rounded-full bg-gray-200/60" />
              <div className="h-6 w-16 rounded-full bg-gray-200/60" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="h-3.5 w-24 rounded bg-gray-200/60" />
              <div className="h-3.5 w-28 rounded bg-gray-200/60" />
              <div className="h-3.5 w-20 rounded bg-gray-200/60" />
              <div className="h-3.5 w-24 rounded bg-gray-200/60" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg bg-gray-200/70" />
              <div className="h-10 rounded-lg bg-gray-200/50" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};
