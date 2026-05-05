/**
 * MIDDLEWARE = código que roda ANTES da rota, em toda requisição que bate no matcher.
 *
 * Neste projeto ele faz duas coisas essenciais:
 * 1) Atualizar/ler a sessão Supabase (tokens em cookie) — sem isso o login “some” ao navegar.
 * 2) Proteger rotas: sem usuário → manda para /login; com usuário em /login → manda para /inicio.
 *
 * Fluxo mental: Request → middleware → (redirect ou segue) → página/API.
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/** Rotas onde um usuário JÁ logado não precisa ficar (evita ver tela de login de novo). */
const AUTH_PATHS = ["/login", "/cadastro"];

/** Rotas de troca de código OAuth/magic link — não aplicamos as mesmas regras de “área logada”. */
function isPublicAuthFlow(pathname: string) {
  return pathname.startsWith("/auth/");
}

/** Prefixos que só podem ser acessados COM sessão válida (área interna do site). */
const PROTECTED_PREFIXES = ["/inicio", "/politica", "/esportes", "/lazer"];

function isAuthPath(pathname: string) {
  return AUTH_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

function isProtectedPath(pathname: string) {
  return PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
}

export async function middleware(request: NextRequest) {
  /**
   * Resposta padrão: “deixa passar” para a rota pedida.
   * Vamos recriar esse objeto quando o Supabase precisar gravar cookies na resposta.
   */
  let supabaseResponse = NextResponse.next({
    request,
  });

  /**
   * Cliente Supabase no edge/middleware: usa cookies da Request e da Response
   * para refresh de sessão — padrão oficial @supabase/ssr.
   */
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
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  /**
   * getUser() valida o JWT com o servidor Auth do Supabase (mais seguro que só ler cookie).
   * Se a sessão estiver perto de expirar, o cliente pode refrescar e setAll grava os novos cookies.
   */
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  /** /auth/callback etc.: não redirecionar para login — deixa o Route Handler concluir o fluxo. */
  if (isPublicAuthFlow(pathname)) {
    return supabaseResponse;
  }

  /** Já logado e tentando abrir login/cadastro → vai direto para a área interna. */
  if (user && isAuthPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/inicio";
    return NextResponse.redirect(url);
  }

  /**
   * Não logado tentando área protegida → login.
   * Guardamos ?next=/politica para depois do login voltar onde queria ir (opcional).
   */
  if (!user && isProtectedPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

/**
 * matcher: em quais URLs o middleware roda.
 * Excluímos arquivos estáticos (_next, imagens, favicon) para não gastar execução à toa.
 */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
