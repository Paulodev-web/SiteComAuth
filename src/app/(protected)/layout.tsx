/**
 * Layout do grupo de rotas "(protected)" — o nome entre parênteses NÃO aparece na URL.
 *
 * URLs reais: /inicio, /politica, ... este layout envolve todas elas com:
 * - header comum
 * - coluna principal (children = cada página)
 * - InterestBanner à direita
 *
 * Acesso sem sessão: redirect para /login (Server Component + Supabase — evita proxy na
 * edge, que em Next 16 + Vercel pode falhar o deploy e devolver 404 em todas as rotas).
 */

import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { InterestBanner } from "@/components/InterestBanner";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 lg:flex-row lg:gap-10">
        <main className="min-w-0 flex-1">{children}</main>
        <InterestBanner />
      </div>
    </div>
  );
}
