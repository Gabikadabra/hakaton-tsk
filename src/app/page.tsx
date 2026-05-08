"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ClientWalletButton from "@/components/ClientWalletButton";
import { Vote, ShieldCheck, BarChart3, Sparkles, Wallet, Timer } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030014] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7c3aed55,transparent_35%),radial-gradient(circle_at_bottom_right,#ec489955,transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-200">
              <Sparkles size={16} />
              SOLANA + PHANTOM VERSION
            </p>

            <h1 className="text-4xl font-black md:text-7xl">
              LIBROS
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                Voting DApp
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Web3 voting platform s Phantom walletom, demo glasanjem i pripremom za Solana blockchain.
            </p>
          </div>

          <ClientWalletButton />
        </header>

        <motion.section
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-20 grid gap-8 md:grid-cols-3"
        >
          <Link href="/create">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur transition hover:scale-[1.02] hover:border-purple-500">
              <Timer className="mb-6 text-purple-300" size={42} />
              <h2 className="mb-4 text-3xl font-black">Create Poll</h2>
              <p className="text-zinc-400">Kreiraj timed poll s opcijama.</p>
            </div>
          </Link>

          <Link href="/polls">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur transition hover:scale-[1.02] hover:border-pink-500">
              <BarChart3 className="mb-6 text-pink-300" size={42} />
              <h2 className="mb-4 text-3xl font-black">Live Polls</h2>
              <p className="text-zinc-400">Pregled anketa i rezultata.</p>
            </div>
          </Link>

          <Link href="/polls/demo">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur transition hover:scale-[1.02] hover:border-cyan-500">
              <Vote className="mb-6 text-cyan-300" size={42} />
              <h2 className="mb-4 text-3xl font-black">Demo Poll</h2>
              <p className="text-zinc-400">Brzi demo voting.</p>
            </div>
          </Link>
        </motion.section>

        <section className="mt-20 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <Wallet className="mb-4 text-purple-300" />
            <h3 className="text-xl font-bold">Phantom Wallet</h3>
            <p className="mt-2 text-zinc-400">Connect/disconnect wallet.</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <ShieldCheck className="mb-4 text-pink-300" />
            <h3 className="text-xl font-bold">Anti Double Vote</h3>
            <p className="mt-2 text-zinc-400">Jedan demo wallet = jedan glas.</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <BarChart3 className="mb-4 text-cyan-300" />
            <h3 className="text-xl font-bold">Live Results</h3>
            <p className="mt-2 text-zinc-400">Rezultati se odmah ažuriraju.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
