/**
 * Route Handler GET /auth/callback
 *
 * Quando o Supabase envia o usuário de volta após:
 * - confirmar e-mail no cadastro, ou
 * - OAuth / magic link (fluxos baseados em `code` na URL),
 * a URL fica algo como: /auth/callback?code=xxxx&next=/inicio
 *
 * Este arquivo troca o `code` por uma sessão real (cookies com tokens).
 * Por isso precisa do createServerClient com cookies na Request e na Response do redirect.
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  /** Código descartável que o Supabase gerou para completar o login no servidor. */
  const code = searchParams.get("code");
  /** Para onde redirecionar depois do sucesso (default: área interna). */
  const next = searchParams.get("next") ?? "/inicio";

  if (code) {
    /** Começamos assumindo redirect para `next`; os cookies serão anexados na resposta final. */
    let response = NextResponse.redirect(`${origin}${next}`);

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value),
            );
            response = NextResponse.redirect(`${origin}${next}`);
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    /**
     * Troca o código OAuth/PKCE pela sessão armazenada em cookie.
     * Se der erro (código inválido/expirado), cai no redirect para login com ?error=auth.
     */
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return response;
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
