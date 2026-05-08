"use client";

import { useEffect, useState } from "react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function ClientWalletButton() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="rounded-xl bg-zinc-800 px-5 py-3 font-bold">
        Loading wallet...
      </button>
    );
  }

  return <WalletMultiButton />;
}
