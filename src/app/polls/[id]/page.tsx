"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ClientWalletButton from "@/components/ClientWalletButton";

export default function PollDetails() {
  const params = useParams();
  const id = params.id as string;

  const [poll, setPoll] = useState<any>(null);
  const [wallet, setWallet] = useState("");
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const polls = JSON.parse(localStorage.getItem("libros_polls") || "[]");
    setPoll(polls.find((p: any) => p.id === id));

    let w = localStorage.getItem("libros_wallet");
    if (!w) {
      w = "DemoWallet_" + Math.random().toString(36).slice(2, 12);
      localStorage.setItem("libros_wallet", w);
    }

    setWallet(w);

    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [id]);

  const savePoll = (updated: any) => {
    const polls = JSON.parse(localStorage.getItem("libros_polls") || "[]");
    const newPolls = polls.map((p: any) => (p.id === updated.id ? updated : p));

    localStorage.setItem("libros_polls", JSON.stringify(newPolls));
    setPoll(updated);
  };

  if (!poll) {
    return (
      <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
        <Link href="/polls" className="text-purple-300">← Polls</Link>
        <p className="mt-10 text-zinc-400">Poll nije pronađen.</p>
      </main>
    );
  }

  const remaining = poll.endsAt - now;
  const timeExpired = remaining <= 0;
  const isClosed = poll.isClosed || timeExpired;
  const sec = Math.max(0, Math.floor(remaining / 1000));
  const time = `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, "0")}`;
  const total = poll.votes.reduce((a: number, b: number) => a + b, 0);
  const alreadyVoted = poll.voters.includes(wallet);
  const isWhitelisted =
    !poll.whitelistEnabled || poll.whitelist.includes(wallet);

  const vote = (i: number) => {
    if (isClosed) return alert("Glasanje je zatvoreno.");
    if (alreadyVoted) return alert("Već si glasao.");
    if (!isWhitelisted) return alert("Nisi na whitelisti.");

    const updated = { ...poll };
    updated.votes[i] += 1;
    updated.voters.push(wallet);

    savePoll(updated);
  };

  const closePoll = () => {
    const updated = { ...poll, isClosed: true };
    savePoll(updated);
  };

  const resetWallet = () => {
    const w = "DemoWallet_" + Math.random().toString(36).slice(2, 12);
    localStorage.setItem("libros_wallet", w);
    setWallet(w);
  };

  return (
    <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-10 flex items-center justify-between">
          <Link href="/polls" className="text-purple-300">← Polls</Link>
          <ClientWalletButton />
        </nav>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-xl px-4 py-2 text-sm font-bold ${
              isClosed
                ? "bg-red-500/20 text-red-300"
                : "bg-green-500/20 text-green-300"
            }`}
          >
            {isClosed ? "CLOSED" : time}
          </span>

          {poll.whitelistEnabled && (
            <span className="rounded-xl bg-yellow-500/20 px-4 py-2 text-sm font-bold text-yellow-300">
              WHITELIST ENABLED
            </span>
          )}

          {isWhitelisted ? (
            <span className="rounded-xl bg-green-500/20 px-4 py-2 text-sm font-bold text-green-300">
              ALLOWED
            </span>
          ) : (
            <span className="rounded-xl bg-red-500/20 px-4 py-2 text-sm font-bold text-red-300">
              NOT WHITELISTED
            </span>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row">
            <div>
              <h1 className="text-5xl font-black">{poll.title}</h1>
              <p className="mt-3 break-all text-sm text-zinc-500">
                Tvoj demo wallet: {wallet}
              </p>
            </div>

            <button
              onClick={resetWallet}
              className="h-fit rounded-xl border border-white/10 bg-black/30 px-5 py-3 text-sm font-bold hover:border-purple-500"
            >
              Change demo wallet
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-black/30 p-5">
              <p className="text-zinc-400">Total votes</p>
              <p className="text-3xl font-black">{total}</p>
            </div>

            <div className="rounded-2xl bg-black/30 p-5">
              <p className="text-zinc-400">Options</p>
              <p className="text-3xl font-black">{poll.options.length}</p>
            </div>

            <div className="rounded-2xl bg-black/30 p-5">
              <p className="text-zinc-400">Voters</p>
              <p className="text-3xl font-black">{poll.voters.length}</p>
            </div>

            <div className="rounded-2xl bg-black/30 p-5">
              <p className="text-zinc-400">Whitelist</p>
              <p className="text-3xl font-black">{poll.whitelist?.length || 0}</p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {poll.options.map((option: string, i: number) => {
              const votes = poll.votes[i];
              const pct = total === 0 ? 0 : Math.round((votes / total) * 100);

              return (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5"
                >
                  <div className="mb-3 flex justify-between">
                    <span className="font-bold">{option}</span>
                    <span>{votes} votes · {pct}%</span>
                  </div>

                  <div className="mb-4 h-3 rounded-full bg-zinc-800">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <button
                    onClick={() => vote(i)}
                    disabled={alreadyVoted || isClosed || !isWhitelisted}
                    className="rounded-xl bg-purple-600 px-5 py-2 font-bold hover:bg-purple-500 disabled:opacity-40"
                  >
                    {isClosed
                      ? "Closed"
                      : alreadyVoted
                      ? "Already voted"
                      : !isWhitelisted
                      ? "Not whitelisted"
                      : "Vote"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-black/30 p-5">
              <h2 className="mb-4 text-xl font-bold">Wallet adrese glasača</h2>
              {poll.voters.length === 0 ? (
                <p className="text-zinc-500">Još nitko nije glasao.</p>
              ) : (
                poll.voters.map((v: string, i: number) => (
                  <p
                    key={i}
                    className="mb-2 break-all rounded-xl bg-zinc-900 p-3 text-sm text-zinc-300"
                  >
                    {v}
                  </p>
                ))
              )}
            </div>

            <div className="rounded-2xl bg-black/30 p-5">
              <h2 className="mb-4 text-xl font-bold">Whitelist</h2>
              {!poll.whitelistEnabled ? (
                <p className="text-zinc-500">Whitelist nije uključen.</p>
              ) : poll.whitelist.length === 0 ? (
                <p className="text-zinc-500">Whitelist je prazan.</p>
              ) : (
                poll.whitelist.map((v: string, i: number) => (
                  <p
                    key={i}
                    className="mb-2 break-all rounded-xl bg-zinc-900 p-3 text-sm text-zinc-300"
                  >
                    {v}
                  </p>
                ))
              )}
            </div>
          </div>

          <button
            onClick={closePoll}
            disabled={isClosed}
            className="mt-8 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-3 font-bold text-red-300 disabled:opacity-40"
          >
            Close Poll
          </button>
        </div>
      </div>
    </main>
  );
}
