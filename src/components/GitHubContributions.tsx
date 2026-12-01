"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type ContributionLevel = 0 | 1 | 2 | 3 | 4;

interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

interface ContributionsResponse {
  total: {
    lastYear?: number;
  } & Record<string, number>;
  contributions: ContributionDay[];
}

const LEVEL_DOTS: Record<ContributionLevel, string> = {
  0: "w-[3px] h-[3px] bg-zinc-300/90 dark:bg-zinc-700/80",
  1: "w-[6px] h-[6px] bg-[#91BEE6]",
  2: "w-[8.5px] h-[8.5px] bg-[#C4B5FD]",
  3: "w-[11px] h-[11px] bg-[#6ee7b7]",
  4: "w-[13px] h-[13px] bg-[#facc15]",
};

const SKELETON_WEEKS = Array.from({ length: 53 }, (_, i) => i);
const SKELETON_DAYS = Array.from({ length: 7 }, (_, i) => i);

function formatUtcDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildCalendar(contributions: ContributionDay[]): (ContributionDay | null)[][] {
  if (contributions.length === 0) {
    return [];
  }

  const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
  const leadingEmpty = firstDate.getUTCDay();
  const padded: (ContributionDay | null)[] = [
    ...Array.from<null>({ length: leadingEmpty }).fill(null),
    ...contributions,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    const chunk = padded.slice(i, i + 7);
    while (chunk.length < 7) {
      chunk.push(null);
    }
    weeks.push(chunk);
  }

  return weeks;
}

export function GitHubContributions() {
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://github-contributions-api.jogruber.de/v4/davenarchives?y=last", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json() as Promise<ContributionsResponse>;
      })
      .then((json) => {
        setData(json);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (data && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [data]);

  const weeks = useMemo(
    () => buildCalendar(data?.contributions ?? []),
    [data]
  );

  const totalCount =
    data?.total?.lastYear ??
    (data?.contributions?.reduce((sum, day) => sum + day.count, 0) ?? null);

  const weekCount = data ? weeks.length : SKELETON_WEEKS.length;

  return (
    <div className="w-full max-w-[960px] mx-auto">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-mono font-light text-xs sm:text-sm tracking-wide text-zinc-400 dark:text-zinc-500">
          05 — github
        </h2>

        <a
          href="https://github.com/davenarchives"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono font-light text-xs sm:text-sm tracking-wider text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white inline-flex items-center gap-1 transition-colors shrink-0"
        >
          @davenarchives
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </a>
      </div>

      {error ? (
        <div className="py-8 text-center font-mono text-xs text-zinc-500 dark:text-zinc-400 space-y-2">
          <p>Unable to load contribution activity right now.</p>
          <a
            href="https://github.com/davenarchives"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-zinc-800 dark:text-zinc-200 underline underline-offset-4"
          >
            View @davenarchives
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
        </div>
      ) : (
        <>
          <div ref={scrollRef} className="overflow-x-auto py-1">
            <div className="w-max mx-auto">
              <div
                className="grid gap-[4px]"
                style={{ gridTemplateColumns: `repeat(${weekCount}, 14px)` }}
              >
                {!data
                  ? SKELETON_WEEKS.map((wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[4px]">
                        {SKELETON_DAYS.map((dIdx) => (
                          <span
                            key={dIdx}
                            className="w-[14px] h-[14px] flex items-center justify-center"
                          >
                            <span className="w-[4px] h-[4px] rounded-full bg-zinc-300/70 dark:bg-zinc-700/60 animate-pulse" />
                          </span>
                        ))}
                      </div>
                    ))
                  : weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[4px]">
                        {week.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              aria-label={`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatUtcDate(day.date)}`}
                              title={`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatUtcDate(day.date)}`}
                              onMouseEnter={() => setHovered(day)}
                              onMouseLeave={() => setHovered(null)}
                              onFocus={() => setHovered(day)}
                              onBlur={() => setHovered(null)}
                              className="group w-[14px] h-[14px] flex items-center justify-center focus:outline-none"
                            >
                              <span
                                className={`rounded-full transition-transform duration-150 group-hover:scale-125 group-focus-visible:scale-125 ${LEVEL_DOTS[day.level]}`}
                              />
                            </button>
                          ) : (
                            <span
                              key={`empty-${wIdx}-${dIdx}`}
                              className="w-[14px] h-[14px]"
                            />
                          )
                        )}
                      </div>
                    ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono font-light text-xs tracking-wide">
            {hovered ? (
              <span className="text-zinc-900 dark:text-zinc-100">
                {hovered.count}{" "}
                {hovered.count === 1 ? "contribution" : "contributions"} ·{" "}
                {formatUtcDate(hovered.date).toLowerCase()}
              </span>
            ) : (
              <span className="text-zinc-500 dark:text-zinc-400">
                {totalCount !== null
                  ? `${totalCount.toLocaleString()} contributions in the last year`
                  : "loading contributions..."}
              </span>
            )}

            <div className="flex items-center gap-2 text-[10px] text-zinc-400 dark:text-zinc-500">
              <span>less</span>
              <div className="flex items-center gap-1">
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span
                    key={level}
                    className="w-[14px] h-[14px] flex items-center justify-center"
                  >
                    <span className={`rounded-full ${LEVEL_DOTS[level]}`} />
                  </span>
                ))}
              </div>
              <span>more</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
