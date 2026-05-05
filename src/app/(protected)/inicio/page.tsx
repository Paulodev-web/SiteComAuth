/**
 * “Dashboard” interno após login — não precisa de TopicVisitTracker
 * (só links para as seções que disparam as contagens).
 * Middleware garante que só usuários autenticados chegam aqui.
 */

import Link from "next/link";

export default function InicioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">
          Bem-vindo ao painel
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Use o menu para explorar as seções. Suas visitas são registradas em
          cookies para personalizar o banner à direita nas próximas sessões.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/politica"
          className="rounded-2xl border border-zinc-200 p-4 transition hover:border-emerald-500/40 hover:shadow-sm dark:border-zinc-800"
        >
          <p className="font-semibold text-rose-600 dark:text-rose-400">
            Política
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Debates, eleições e poder.
          </p>
        </Link>
        <Link
          href="/esportes"
          className="rounded-2xl border border-zinc-200 p-4 transition hover:border-emerald-500/40 hover:shadow-sm dark:border-zinc-800"
        >
          <p className="font-semibold text-emerald-600 dark:text-emerald-400">
            Esportes
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Campeonatos e agenda esportiva.
          </p>
        </Link>
        <Link
          href="/lazer"
          className="rounded-2xl border border-zinc-200 p-4 transition hover:border-emerald-500/40 hover:shadow-sm dark:border-zinc-800"
        >
          <p className="font-semibold text-violet-600 dark:text-violet-400">
            Lazer
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Cultura, viagens e descanso.
          </p>
        </Link>
      </div>
    </div>
  );
}
