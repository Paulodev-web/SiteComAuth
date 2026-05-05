"use client";

/**
 * Encerra a sessão no Supabase (limpa tokens/cookies de auth geridos pelo cliente)
 * e volta o usuário para a página pública "/".
 *
 * router.refresh() garante que Server Components parem de mostrar estado “logado”.
 */

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      Sair
    </button>
  );
}
