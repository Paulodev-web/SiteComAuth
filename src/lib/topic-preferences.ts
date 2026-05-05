/**
 * Preferências de navegação via COOKIE (separado do Auth Supabase).
 *
 * - Auth Supabase = quem é o usuário (sessão segura em cookies HttpOnly geridos pelo SDK).
 * - Este cookie = agregado simples de “quantas vezes visitou cada tema” para o banner.
 *
 * Gravamos em JSON no cookie para poder ler/rastrear no cliente sem backend próprio.
 * Não coloque dados sensíveis aqui — cookies do browser são visíveis ao usuário.
 */

/** Nome do cookie no navegador (valor = JSON stringificado). */
export const TOPIC_COOKIE = "topic_visit_counts";

/** Identificadores das três seções do exercício — limitados para TypeScript ajudar. */
export type TopicId = "politica" | "esportes" | "lazer";

/** Metadados para UI (título, texto de propaganda, classes de cor). */
export const TOPICS: Record<
  TopicId,
  { label: string; tagline: string; accent: string }
> = {
  politica: {
    label: "Política",
    tagline: "Análises e cobertura nacional.",
    accent: "from-rose-600 to-orange-500",
  },
  esportes: {
    label: "Esportes",
    tagline: "Resultados, clubes e jogos ao vivo.",
    accent: "from-emerald-600 to-teal-500",
  },
  lazer: {
    label: "Lazer",
    tagline: "Cultura, viagens e bem-estar.",
    accent: "from-violet-600 to-indigo-500",
  },
};

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Converte string do cookie em objeto de contagens (com validação básica). */
function parseCounts(raw: string | undefined): Partial<Record<TopicId, number>> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: Partial<Record<TopicId, number>> = {};
    (["politica", "esportes", "lazer"] as const).forEach((id) => {
      const n = parsed[id];
      if (typeof n === "number" && Number.isFinite(n) && n >= 0) {
        out[id] = Math.floor(n);
      }
    });
    return out;
  } catch {
    return {};
  }
}

/**
 * Chamado quando o usuário abre uma página de tema.
 * Lê o cookie atual, incrementa o contador daquele tema, grava de volta.
 * Roda só no browser (document.cookie).
 */
export function recordTopicVisit(topicId: TopicId): void {
  if (typeof document === "undefined") return;

  const prev = parseCounts(
    document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${TOPIC_COOKIE}=`))
      ?.split("=")[1],
  );

  const next = { ...prev, [topicId]: (prev[topicId] ?? 0) + 1 };

  const encoded = encodeURIComponent(JSON.stringify(next));
  /** Path=/ = vale para o site inteiro; SameSite=Lax = cookie enviado em navegação normal no mesmo site. */
  document.cookie = `${TOPIC_COOKIE}=${encoded}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax`;
}

/** Lê o cookie no cliente para o banner decidir o que destacar. */
export function readTopicCountsFromDocument(): Partial<Record<TopicId, number>> {
  if (typeof document === "undefined") return {};
  const raw = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${TOPIC_COOKIE}=`))
    ?.split("=")[1];
  return parseCounts(raw ? decodeURIComponent(raw) : undefined);
}

/** Ordena por mais visitado e corta os N primeiros para exibir no banner. */
export function getTopTopics(
  counts: Partial<Record<TopicId, number>>,
  limit = 3,
): { id: TopicId; visits: number }[] {
  return (Object.entries(counts) as [TopicId, number][])
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id, visits]) => ({ id, visits }));
}
