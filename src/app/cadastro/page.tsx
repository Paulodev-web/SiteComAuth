/**
 * Rota /cadastro — página pública que só encapsula o CadastroForm (client).
 * Se já existe sessão, redireciona para /inicio.
 */

import Link from "next/link";
import { redirect } from "next/navigation";
import { CadastroForm } from "@/components/CadastroForm";
import { createClient } from "@/lib/supabase/server";

export default async function CadastroPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    redirect("/inicio");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center bg-zinc-50 px-4 py-16 dark:bg-zinc-950">
      <CadastroForm />
      <p className="mx-auto mt-8 max-w-md text-center text-sm text-zinc-500">
        <Link href="/" className="underline hover:text-zinc-700 dark:hover:text-zinc-300">
          Voltar à página inicial
        </Link>
      </p>
    </div>
  );
}
