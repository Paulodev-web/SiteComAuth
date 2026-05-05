"use client";

/**
 * Formulário de LOGIN (lado do cliente).
 *
 * Fluxo:
 * 1) Usuário envia email + senha.
 * 2) signInWithPassword fala com o Auth do Supabase; se OK, os cookies de sessão são gravados no browser.
 * 3) router.push leva para /inicio ou para ?next= (se veio do middleware ao tentar página protegida).
 * 4) router.refresh() força o Next a rebuscar dados no servidor com a NOVA sessão (Server Components atualizam).
 */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  /** Destino interno após login bem-sucedido (ex.: "/politica") — vem de ?next=. */
  nextPath?: string;
  /** Erro genérico na URL (ex.: falha no callback OAuth). */
  error?: string;
};

export function LoginForm({ nextPath, error: initialError }: Props) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError ? "Falha na autenticação." : "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    /** Cliente browser Supabase — sessão será persistida em cookies gerenciados pelo SDK. */
    const supabase = createClient();
    const { error: signError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (signError) {
      setError(signError.message);
      return;
    }
    /**
     * Evita open redirect: só aceita path relativo interno.
     * (Não redirecionar para "//evil.com" ou "javascript:...")
     */
    const safe =
      nextPath &&
      nextPath.startsWith("/") &&
      !nextPath.startsWith("//") &&
      !nextPath.includes(":")
        ? nextPath
        : "/inicio";
    router.push(safe);
    /** Atualiza Server Components para verem o usuário logado sem F5 manual. */
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Entrar</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Acesse as áreas internas do portal com seu e-mail e senha.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Senha
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>
        {(error || initialError) && (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error || "Verifique o link ou tente novamente."}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading ? "Entrando…" : "Entrar"}
        </button>
      </form>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
        Não tem conta?{" "}
        <Link
          href="/cadastro"
          className="font-medium text-emerald-700 underline hover:text-emerald-800 dark:text-emerald-400"
        >
          Criar conta
        </Link>
      </p>
    </div>
  );
}
