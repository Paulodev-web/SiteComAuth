"use client";

/**
 * Banner lateral “Para você” baseado no cookie de visitas.
 *
 * useEffect + readTopicCountsFromDocument: no primeiro paint no cliente lemos document.cookie
 * (SSR não tem esse cookie da mesma forma para UI hidratada sem flash — aqui aceitamos leitura só client-side).
 *
 * Se não houver dados ainda, mostramos texto explicando que navegar nas seções preenche o banner.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  TOPICS,
  getTopTopics,
  readTopicCountsFromDocument,
  type TopicId,
} from "@/lib/topic-preferences";

export function InterestBanner() {
  const [top, setTop] = useState<{ id: TopicId; visits: number }[]>([]);

  useEffect(() => {
    const counts = readTopicCountsFromDocument();
    setTop(getTopTopics(counts, 3));
  }, []);

  if (top.length === 0) {
    return (
      <aside className="w-full shrink-0 lg:w-72">
        <div className="sticky top-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Preferências
          </p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Navegue pelas seções Política, Esportes ou Lazer para vermos sugestões
            personalizadas aqui nas próximas visitas.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-full shrink-0 lg:w-72">
      <div className="sticky top-6 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Para você
        </p>
        {top.map(({ id, visits }) => {
          const meta = TOPICS[id];
          return (
            <div
              key={id}
              className="overflow-hidden rounded-2xl border border-zinc-200 shadow-sm dark:border-zinc-700"
            >
              <div
                className={`bg-gradient-to-br px-4 py-3 text-white ${meta.accent}`}
              >
                <p className="text-lg font-semibold">{meta.label}</p>
                <p className="text-sm text-white/90">{meta.tagline}</p>
              </div>
              <div className="space-y-3 bg-white p-4 dark:bg-zinc-950">
                <p className="text-sm text-zinc-600 dark:text-zinc-300">
                  Você abriu esta área{" "}
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {visits}
                  </span>{" "}
                  {visits === 1 ? "vez" : "vezes"}. Confira novidades escolhidas
                  para o seu perfil.
                </p>
                <Link
                  href={`/${id}`}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  Ver mais em {meta.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
