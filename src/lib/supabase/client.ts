/**
 * Cliente Supabase para o NAVEGADOR (React no cliente).
 *
 * Por que existe um arquivo só para o browser?
 * - No Next.js, código que roda no servidor não pode usar `window`/`document`.
 * - Componentes marcados com "use client" precisam de um cliente que grave a sessão
 *   nos cookies de forma que o Supabase entenda (pacote @supabase/ssr faz isso).
 *
 * Quando usar:
 * - Formulários de login/cadastro, botão sair, qualquer interação auth no cliente.
 */

import { createBrowserClient } from "@supabase/ssr";

/**
 * Cria (ou reutiliza internamente) o cliente Supabase ligado ao cookies do browser.
 * NEXT_PUBLIC_* são variáveis expostas ao frontend — por isso usamos a chave
 * "anon/publishable": ela é pública por design, protegida por regras (RLS) no Supabase.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
