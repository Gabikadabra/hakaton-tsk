"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ClientWalletButton from "@/components/ClientWalletButton";

const OPTIONS = ["Zadar", "Split", "Varaždin"];
const VOTES_KEY = "libros_demo_votes";
const VOTERS_KEY = "libros_demo_voters";
const WALLET_KEY = "libros_demo_wallet";

export default function DemoPoll() {
  const [votes, setVotes] = useState([5, 3, 1]);
  const [voters, setVoters] = useState<string[]>([]);
  const [wallet, setWallet] = useState("");

  useEffect(() => {
    const savedVotes = localStorage.getItem(VOTES_KEY);
    const savedVoters = localStorage.getItem(VOTERS_KEY);

    if (savedVotes) setVotes(JSON.parse(savedVotes));
    if (savedVoters) setVoters(JSON.parse(savedVoters));

    let w = localStorage.getItem(WALLET_KEY);
    if (!w) {
      w = "DemoWallet_" + Math.random().toString(36).slice(2, 12);
      localStorage.setItem(WALLET_KEY, w);
    }

    setWallet(w);
  }, []);

  const total = votes.reduce((a, b) => a + b, 0);
  const alreadyVoted = voters.includes(wallet);

  const vote = (i: number) => {
    if (alreadyVoted) return alert("Već si glasao.");

    const newVotes = [...votes];
    newVotes[i] += 1;

    const newVoters = [...voters, wallet];

    setVotes(newVotes);
    setVoters(newVoters);

    localStorage.setItem(VOTES_KEY, JSON.stringify(newVotes));
    localStorage.setItem(VOTERS_KEY, JSON.stringify(newVoters));
  };

  const reset = () => {
    localStorage.removeItem(VOTES_KEY);
    localStorage.removeItem(VOTERS_KEY);
    localStorage.removeItem(WALLET_KEY);
    location.reload();
  };

  return (
    <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <nav className="mb-10 flex items-center justify-between">
          <Link href="/polls" className="text-purple-300">← Polls</Link>
          <ClientWalletButton />
        </nav>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-5xl font-black">Gdje idemo na izlet?</h1>
          <p className="mt-3 break-all text-sm text-zinc-500">Tvoj demo wallet: {wallet}</p>

          <div className="mt-8 space-y-5">
            {OPTIONS.map((option, i) => {
              const pct = total === 0 ? 0 : Math.round((votes[i] / total) * 100);

              return (
                <div key={option} className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <div className="mb-3 flex justify-between">
                    <span className="font-bold">{option}</span>
                    <span>{votes[i]} votes · {pct}%</span>
                  </div>

                  <div className="mb-4 h-3 rounded-full bg-zinc-800">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <button
                    onClick={() => vote(i)}
                    disabled={alreadyVoted}
                    className="rounded-xl bg-purple-600 px-5 py-2 font-bold hover:bg-purple-500 disabled:opacity-40"
                  >
                    {alreadyVoted ? "Already voted" : "Vote"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-black/30 p-5">
            <h2 className="mb-4 text-xl font-bold">Wallet adrese glasača</h2>
            {voters.length === 0 ? (
              <p className="text-zinc-500">Još nitko nije glasao.</p>
            ) : (
              voters.map((v, i) => (
                <p key={i} className="mb-2 break-all rounded-xl bg-zinc-900 p-3 text-sm text-zinc-300">{v}</p>
              ))
            )}
          </div>

          <button
            onClick={reset}
            className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-3 font-bold text-red-300"
          >
            Reset demo
          </button>
        </div>
      </div>
    </main>
  );
}
