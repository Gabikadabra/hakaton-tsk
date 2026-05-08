"use client";

import Link from "next/link";
import { useState } from "react";
import ClientWalletButton from "@/components/ClientWalletButton";

export default function CreatePollPage() {
  const [title, setTitle] = useState("Gdje idemo na izlet?");
  const [options, setOptions] = useState("Zadar, Split, Varaždin");
  const [minutes, setMinutes] = useState(5);
  const [whitelistEnabled, setWhitelistEnabled] = useState(false);
  const [whitelist, setWhitelist] = useState("");

  const createPoll = () => {
    const parsedOptions = options
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean);

    const parsedWhitelist = whitelist
      .split(",")
      .map((w) => w.trim())
      .filter(Boolean);

    if (title.trim().length < 3) return alert("Naslov je prekratak.");
    if (parsedOptions.length < 2) return alert("Trebaš barem 2 opcije.");
    if (minutes < 1) return alert("Trajanje mora biti barem 1 minuta.");

    const poll = {
      id: crypto.randomUUID(),
      title: title.trim(),
      options: parsedOptions,
      votes: parsedOptions.map(() => 0),
      voters: [],
      createdAt: Date.now(),
      endsAt: Date.now() + minutes * 60 * 1000,
      isClosed: false,
      whitelistEnabled,
      whitelist: parsedWhitelist,
      creator: "DemoCreator",
    };

    const polls = JSON.parse(localStorage.getItem("libros_polls") || "[]");
    polls.unshift(poll);

    localStorage.setItem("libros_polls", JSON.stringify(polls));

    window.location.href = `/polls/${poll.id}`;
  };

  return (
    <main className="min-h-screen bg-[#030014] px-6 py-8 text-white">
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-purple-300">← Home</Link>
          <ClientWalletButton />
        </nav>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-5xl font-black">Create Poll</h1>
          <p className="mt-3 text-zinc-400">
            Kreiraj timed poll s whitelistom i automatskim zatvaranjem.
          </p>

          <label className="mt-8 block font-bold">Naslov ankete</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none focus:border-purple-500"
          />

          <label className="mt-5 block font-bold">Opcije, odvojene zarezom</label>
          <input
            value={options}
            onChange={(e) => setOptions(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none focus:border-purple-500"
          />

          <label className="mt-5 block font-bold">Trajanje u minutama</label>
          <input
            type="number"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="mt-2 w-full rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none focus:border-purple-500"
          />

          <label className="mt-6 flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
            <input
              type="checkbox"
              checked={whitelistEnabled}
              onChange={(e) => setWhitelistEnabled(e.target.checked)}
            />
            <span className="font-bold">Enable whitelist</span>
          </label>

          {whitelistEnabled && (
            <>
              <label className="mt-5 block font-bold">
                Whitelist demo wallet adrese, odvojene zarezom
              </label>
              <textarea
                value={whitelist}
                onChange={(e) => setWhitelist(e.target.value)}
                className="mt-2 h-32 w-full rounded-2xl border border-zinc-700 bg-black/40 p-4 outline-none focus:border-purple-500"
                placeholder="DemoWallet_abc123, DemoWallet_xyz789"
              />
              <p className="mt-2 text-sm text-zinc-500">
                Napomena: tvoj demo wallet vidiš na stranici pojedinog polla.
              </p>
            </>
          )}

          <button
            onClick={createPoll}
            className="mt-8 w-full rounded-2xl bg-purple-600 px-8 py-4 font-bold hover:bg-purple-500"
          >
            Create Poll
          </button>
        </div>
      </div>
    </main>
  );
}
