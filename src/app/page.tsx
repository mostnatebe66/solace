"use client";

import useSWR from "swr";
import { useMemo, useState, useEffect, useRef, useCallback } from "react";

type Advocate = {
  id?: string;
  firstName: string;
  lastName: string;
  city: string;
  state: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: string | number;
};
type ApiResponse = { data: Advocate[] };

const fetcher = async (url: string): Promise<ApiResponse> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export default function Page() {
  const { data, error, isLoading } = useSWR<ApiResponse>("/api/advocates", fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 10_000,
  });

  const list = (data?.data ?? []) as Advocate[];
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const loadingMoreRef = useRef(false);

  const filtered = useMemo(() => {
    const t = term.trim().toLowerCase();
    if (!t) return list;
    return list.filter((a) =>
      a.firstName.toLowerCase().includes(t) ||
      a.lastName.toLowerCase().includes(t) ||
      a.city.toLowerCase().includes(t) ||
      a.state.toLowerCase().includes(t) ||
      a.degree.toLowerCase().includes(t) ||
      a.specialties.some((s) => s.toLowerCase().includes(t)) ||
      String(a.yearsOfExperience).includes(t) ||
      String(a.phoneNumber).includes(t)
    );
  }, [list, term]);

  useEffect(() => {
    setPage(1);
    loadingMoreRef.current = false;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [term]);

  const visible = useMemo(() => filtered.slice(0, page * pageSize), [filtered, page]);
  const canLoadMore = visible.length < filtered.length;

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !canLoadMore || loadingMoreRef.current) return;

    const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 48; 
    if (nearBottom) {
      loadingMoreRef.current = true;
      setPage((p) => p + 1);
      requestAnimationFrame(() => {
        loadingMoreRef.current = false;
      });
    }
  }, [canLoadMore]);

  if (isLoading) return <main className="mx-auto max-w-7xl p-6">Loading…</main>;
  if (error) return <main className="mx-auto max-w-7xl p-6 text-red-600">Failed to load</main>;

  return (
    <main className="min-h-screen bg-gradient-conic from-violet-200 via-violet-300 to-violet-50">
      <h1 className="text-2xl font-semibold tracking-tight">Solace Advocates</h1>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label htmlFor="advocate-search" className="text-sm font-medium text-gray-700">
          Search
        </label>
        <input
          id="advocate-search"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search advocates..."
          className="w-72 rounded-md border border-violet-300 bg-white px-3 py-2 text-sm shadow-sm outline-none ring-0 placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
        />
        <button
          onClick={() => setTerm("")}
          className="rounded-md border border-violet-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 shadow-sm transition hover:bg-violet-50 hover:text-violet-700 focus:ring-2 focus:ring-violet-200"
        >
          Reset
        </button>
        <span className="text-sm text-gray-600">
          Showing <strong>{visible.length}</strong> of <strong>{filtered.length}</strong>
        </span>
      </div>

      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="mt-6 max-h-[80vh] overflow-y-auto overflow-x-auto border border-gray-200 shadow-sm"
      >
        <table className="min-w-full table-auto">
          <thead>
            <tr>
              {[
                "First Name",
                "Last Name",
                "City",
                "State",
                "Degree",
                "Specialties",
                "Years of Experience",
                "Phone Number",
              ].map((h) => (
                <th
                  key={h}
                  className="sticky top-0 z-20 bg-violet-200 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700 shadow-sm"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.map((a, i) => (
              <tr
                key={a.id ?? `${a.firstName}-${a.lastName}-${a.phoneNumber}`}
                className={`transition-colors ${i % 2 === 0 ? "bg-white" : "bg-violet-50"} hover:bg-gray-100`}
              >
                <td className="px-4 py-3 text-sm text-gray-800">{a.firstName}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.lastName}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.city}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.state}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.degree}</td>
                <td className="px-4 py-3 text-sm text-violet-800">
                  {(() => {
                    const max = 2;
                    const first = a.specialties.slice(0, max);
                    const rest = a.specialties.slice(max);
                    return (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {first.map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-violet-100 px-2 py-0.5 text-sm text-violet-800"
                          >
                            {s}
                          </span>
                        ))}
                        {rest.length > 0 && (
                          <span className="relative inline-flex group">
                            <span
                              className="cursor-default rounded-md border border-violet-700 bg-violet-100 px-2 py-0.5 text-sm text-violet-900 outline-none focus:ring-2 focus:ring-violet-300 hover:bg-violet-200"                           
                            >
                              +{rest.length} more
                            </span>
                            <div
                              role="tooltip"
                              className="pointer-events-none absolute left-0 top-full z-20 mt-2 w-72 rounded-lg border border-violet-200 bg-violet-50 p-3 text-xs text-violet-900 shadow-lg opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
                            >
                              <div className="mb-1 font-semibold text-violet-900">More specialties</div>
                              <ul className="list-inside list-disc space-y-1">
                                {rest.map((s) => (
                                  <li key={s} className="leading-snug">{s}</li>
                                ))}
                              </ul>
                              <div className="absolute left-4 -top-1 h-2 w-2 rotate-45 border-l border-t border-violet-200 bg-violet-50" />
                            </div>
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.yearsOfExperience}</td>
                <td className="px-4 py-3 text-sm text-gray-800">{a.phoneNumber}</td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-sm text-gray-600">
                  No advocates match “{term}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
