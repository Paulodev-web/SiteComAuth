/**
 * Rota /cadastro — página pública que só encapsula o CadastroForm (client).
 * O middleware redireciona usuários já logados para /inicio (evita cadastro duplicado na sessão).
 */

import Link from "next/link";
import { CadastroForm } from "@/components/CadastroForm";

export default function CadastroPage() {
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
