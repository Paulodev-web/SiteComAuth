/**
 * Cabeçalho da área logada: navegação entre rotas internas + LogoutButton.
 *
 * Este arquivo é Server Component por padrão (sem "use client") porque só renderiza links estáticos.
 * LogoutButton é Client Component isolado — isso é composição típica no App Router.
 */

import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

const nav = [
  { href: "/inicio", label: "Início" },
  { href: "/politica", label: "Política" },
  { href: "/esportes", label: "Esportes" },
  { href: "/lazer", label: "Lazer" },
];

export function AppHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/inicio" className="text-lg font-semibold tracking-tight">
          Portal<span className="text-emerald-600">News</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              {item.label}
            </Link>
          ))}
          <LogoutButton />
        </nav>
      </div>
    </header>
  );
}
