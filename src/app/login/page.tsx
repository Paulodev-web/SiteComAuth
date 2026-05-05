/**
 * Rota /login — Server Component que só monta o layout e repassa query params.
 *
 * searchParams no App Router (Next 15+) pode vir como Promise — por isso await searchParams.
 * - next: destino após login (ex.: link externo com ?next=/politica).
 * - error: vindo do callback OAuth em falha (auth/callback redireciona com ?error=auth).
 */

import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { createClient } from "@/lib/supabase/server";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    redirect("/inicio");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center bg-zinc-50 px-4 py-16 dark:bg-zinc-950">
      <LoginForm nextPath={params.next} error={params.error} />
      <p className="mx-auto mt-8 max-w-md text-center text-sm text-zinc-500">
        <Link href="/" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
          Voltar à página inicial
        </Link>
      </p>
    </div>
  );
}
