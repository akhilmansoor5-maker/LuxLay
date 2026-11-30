"use client";

import { useMemo, useState } from "react";
import { projectCategories, projects } from "@/lib/content";

export function ProjectLedger() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter projects">
        {projectCategories.map((category) => {
          const selected = filter === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(category)}
              className={
                selected
                  ? "inline-flex min-h-11 shrink-0 items-center rounded-full bg-sand px-4 text-sm font-semibold text-ink"
                  : "inline-flex min-h-11 shrink-0 items-center rounded-full border border-line px-4 text-sm font-semibold text-paper hover:border-sand"
              }
            >
              {category}
            </button>
          );
        })}
      </div>
      <ul className="mt-8 border-t border-line">
        {visible.map((project, index) => (
          <li
            key={`${project.title}-${project.place}`}
            className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:items-baseline md:gap-6"
          >
            <span className="text-xs font-semibold tracking-[0.16em] text-sand md:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="md:col-span-4">
              <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
              <p className="text-sm text-muted">{project.category}</p>
            </div>
            <p className="text-sm text-paper md:col-span-3">{project.place}</p>
            <div className="md:col-span-4">
              <p className="text-sm font-medium">{project.size}</p>
              <p className="text-sm text-muted">{project.system}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">
        Names of clients are published only with permission. Many further homes between 1,000 and 10,000+ sq ft have been supplied across Kerala.
      </p>
    </div>
  );
}
