"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ClientWalletButton from "@/components/ClientWalletButton";

export default function PollsPage() {
  const [polls, setPolls] = useState<any[]>([]);

  useEffect(() => {
    setPolls(JSON.parse(localStorage.getItem("libros_polls") || "[]"));
  }, []);

  return (
    <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-purple-300">← Home</Link>
          <ClientWalletButton />
        </nav>

        <div className="mt-10 flex items-center justify-between">
          <div>
            <h1 className="text-5xl font-black">Live Polls</h1>
            <p className="mt-3 text-zinc-400">Lista pollova u ovom browseru.</p>
          </div>

          <Link href="/create" className="rounded-xl bg-purple-600 px-5 py-3 font-bold">
            + Create
          </Link>
        </div>

        <div className="mt-10 grid gap-5">
          <Link href="/polls/demo">
            <div className="rounded-3xl border border-purple-500/30 bg-purple-500/10 p-6 hover:border-purple-400">
              <h2 className="text-2xl font-bold">Default Demo Poll</h2>
              <p className="mt-2 text-zinc-400">Gdje idemo na izlet?</p>
            </div>
          </Link>

          {polls.length === 0 ? (
            <p className="text-zinc-400">Nema custom pollova.</p>
          ) : (
            polls.map((poll) => (
              <Link key={poll.id} href={`/polls/${poll.id}`}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 hover:border-purple-500">
                  <h2 className="text-2xl font-bold">{poll.title}</h2>
                  <p className="mt-2 text-zinc-400">
                    {poll.options.length} opcije · {poll.voters.length} glasača
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
