import "./globals.css";
import SolanaProvider from "@/components/WalletProvider";

export const metadata = {
  title: "LIBROS Solana Voting",
  description: "Solana + Phantom voting dapp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr">
      <body>
        <SolanaProvider>{children}</SolanaProvider>
      </body>
    </html>
  );
}
