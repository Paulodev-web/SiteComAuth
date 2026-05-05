/**
 * Página inicial "/" — PÚBLICA.
 *
 * createClient() aqui é o servidor (lib/supabase/server.ts).
 * getUser() lê a sessão dos cookies da requisição HTTP atual.
 *
 * Se já existe usuário, não faz sentido mostrar “Entrar” de novo → redirect("/inicio").
 * Caso contrário renderizamos landing com links para login/cadastro.
 */

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/inicio");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24 dark:bg-zinc-950">
      <div className="max-w-lg text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Portal<span className="text-emerald-600">News</span>
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Conteúdo interno disponível apenas para usuários autenticados. Faça
          login para acessar Política, Esportes, Lazer e seu banner de
          recomendações com base nas páginas que você mais visita.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-emerald-700"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="inline-flex rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            Criar conta
          </Link>
        </div>
      </div>
    </div>
  );
}
