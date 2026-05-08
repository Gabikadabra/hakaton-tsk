"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function PollsPage() {
  const [polls, setPolls] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [status, setStatus] = useState("all");

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("libros_polls") || "[]"
    );

    setPolls(saved);
  }, []);

  const filtered = useMemo(() => {
    let arr = [...polls];

    arr = arr.filter((poll) =>
      poll.title.toLowerCase().includes(search.toLowerCase())
    );

    if (status === "open") {
      arr = arr.filter(
        (p) => !p.isClosed && p.endsAt > Date.now()
      );
    }

    if (status === "closed") {
      arr = arr.filter(
        (p) => p.isClosed || p.endsAt < Date.now()
      );
    }

    if (sort === "newest") {
      arr.sort((a, b) => b.createdAt - a.createdAt);
    }

    if (sort === "oldest") {
      arr.sort((a, b) => a.createdAt - b.createdAt);
    }

    if (sort === "votes") {
      arr.sort(
        (a, b) =>
          b.votes.reduce((x: number, y: number) => x + y, 0) -
          a.votes.reduce((x: number, y: number) => x + y, 0)
      );
    }

    return arr;
  }, [polls, search, sort, status]);

  return (
    <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-purple-300">
          ← Home
        </Link>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-5xl font-black">
              Live Polls
            </h1>

            <p className="mt-3 text-zinc-400">
              Pregled svih aktivnih i završenih anketa
            </p>
          </div>

          <Link
            href="/create"
            className="rounded-2xl bg-purple-600 px-6 py-4 font-bold hover:bg-purple-500"
          >
            Create Poll
          </Link>
        </div>

        <div className="mt-10 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-4">
          <input
            placeholder="Search polls..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none focus:border-purple-500"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="votes">Most Votes</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none"
          >
            <option value="all">All Polls</option>
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>

          <div className="flex items-center justify-center rounded-2xl bg-black/30 p-4 font-bold">
            {filtered.length} Polls
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-zinc-400">
            No polls found.
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filtered.map((poll) => {
              const total = poll.votes.reduce(
                (a: number, b: number) => a + b,
                0
              );

              const closed =
                poll.isClosed || poll.endsAt < Date.now();

              return (
                <Link
                  key={poll.id}
                  href={`/polls/${poll.id}`}
                >
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-purple-500 hover:bg-white/[0.07]">
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className={`rounded-xl px-4 py-2 text-xs font-bold ${
                          closed
                            ? "bg-red-500/20 text-red-300"
                            : "bg-green-500/20 text-green-300"
                        }`}
                      >
                        {closed ? "CLOSED" : "LIVE"}
                      </span>

                      {poll.whitelistEnabled && (
                        <span className="rounded-xl bg-yellow-500/20 px-4 py-2 text-xs font-bold text-yellow-300">
                          WHITELIST
                        </span>
                      )}
                    </div>

                    <h2 className="text-3xl font-black">
                      {poll.title}
                    </h2>

                    <div className="mt-6 grid grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-black/30 p-4">
                        <p className="text-sm text-zinc-400">
                          Votes
                        </p>

                        <p className="mt-1 text-2xl font-black">
                          {total}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-black/30 p-4">
                        <p className="text-sm text-zinc-400">
                          Options
                        </p>

                        <p className="mt-1 text-2xl font-black">
                          {poll.options.length}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-black/30 p-4">
                        <p className="text-sm text-zinc-400">
                          Voters
                        </p>

                        <p className="mt-1 text-2xl font-black">
                          {poll.voters.length}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-sm text-zinc-500">
                        Poll ID
                      </p>

                      <p className="mt-2 break-all text-xs text-zinc-400">
                        {poll.id}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
