# LIBROS Solana Voting DApp

LIBROS Solana Voting DApp je moderna Web3 aplikacija za decentralizirano glasanje napravljena pomoću Solana blockchaina, Next.js frameworka i Phantom wallet integracije. Projekt je razvijen za hackathon / školski projekt s ciljem demonstracije blockchain tehnologije, decentraliziranog glasanja i modernog responsive UI dizajna.

Aplikacija omogućava kreiranje anketa, glasanje u stvarnom vremenu, whitelist sustav, anti double vote zaštitu, vremenski ograničene pollove i prikaz rezultata uživo.

---

# Glavne funkcionalnosti

## Voting System

- Kreiranje više anketa
- Dodavanje više opcija glasanja
- Glasanje u stvarnom vremenu
- Automatski izračun rezultata
- Postotci glasova
- Progress barovi
- Pregled svih opcija i rezultata

---

## Anti Double Vote

Sustav sprječava korisnika da glasa više puta.

Koristi se:

- VoteRecord PDA
- wallet autentifikacija
- validacija postojećeg glasa

---

## Whitelist System

Kod kreiranja ankete moguće je uključiti whitelist wallet adresa.

Ako je whitelist aktivan:

- samo dozvoljeni walleti mogu glasati
- ostali korisnici dobivaju upozorenje
- UI prikazuje whitelist status

---

## Timed Polls

Ankete mogu trajati određeno vrijeme.

Funkcionalnosti:

- countdown timer
- automatsko zatvaranje
- prikaz preostalog vremena
- ručno zatvaranje ankete

---

## Wallet Authentication

Integrirana je Phantom wallet podrška pomoću Solana Wallet Adaptera.

Podržano:

- connect wallet
- disconnect wallet
- wallet verification
- wallet address validation

---

## Responsive UI

Moderni Web3 dizajn uključuje:

- dark mode
- gradient efekte
- glassmorphism
- responsive layout
- mobile support
- animacije
- hover efekti
- progress barove
- moderne kartice

---

# Tehnologije

Projekt koristi:

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

---

## Blockchain

- Solana
- Anchor Framework
- Solana Web3.js
- Phantom Wallet
- Solana Wallet Adapter

---

## Hosting

- Vercel

---

# Struktura projekta

```text
src/
├── app/
│   ├── create/
│   │   └── page.tsx
│   │
│   ├── polls/
│   │   ├── page.tsx
│   │   ├── demo/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── WalletProvider.tsx
│   └── ClientWalletButton.tsx
│
├── lib/
│   └── program.ts
│
└── idl/
    └── voting_dapp.json