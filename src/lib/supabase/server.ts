/**
 * Cliente Supabase para o SERVIDOR (Server Components, Route Handlers, etc.).
 *
 * Diferença principal vs client.ts:
 * - Aqui usamos `cookies()` do Next para ler/escrever os cookies HTTP da requisição.
 * - A sessão do usuário (tokens do Supabase) fica armazenada em cookies; o servidor
 *   precisa desses cookies para chamar `getUser()` e saber quem está logado.
 */

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Retorna um cliente Supabase configurado para a requisição atual.
 * Em Server Components, às vezes não dá para *setar* cookie (Next pode lançar erro);
 * por isso o try/catch no setAll — outra parte do pipeline já pode ter atualizado a sessão.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        /** Lê todos os cookies enviados pelo browser nesta requisição. */
        getAll() {
          return cookieStore.getAll();
        },
        /**
         * O Supabase persiste tokens/refreshes aqui.
         * Se falhar (ex.: durante render estático), ignoramos — não quebra a página.
         */
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Component — pode não poder gravar cookie; rota anterior pode já ter atualizado.
          }
        },
      },
    },
  );
}
