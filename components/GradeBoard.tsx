import { flexibleGrades, gradeKey, grades } from "@/lib/content";

export function GradeBoard() {
  return (
    <div>
      <div className="space-y-8">
        {grades.map((row) => (
          <div key={row.label}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              {row.label}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {row.items.map((item) => {
                const flexible = flexibleGrades.has(item);
                return (
                  <li key={item}>
                    <span
                      className={
                        flexible
                          ? "inline-flex min-h-11 min-w-11 flex-col items-center justify-center rounded-full bg-sand px-4 py-1 text-sm font-semibold text-ink"
                          : "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line px-4 text-sm font-semibold text-paper"
                      }
                    >
                      {item}
                      {flexible ? (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
                          Flexible
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{gradeKey}</p>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
        Most grades are held in stock. Any grade can be ordered. For large slabs we recommend C2 with S1.
      </p>
    </div>
  );
}
