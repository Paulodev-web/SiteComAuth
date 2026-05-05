"use client";

/**
 * Componente “invisível” (renderiza null) só para efeito colateral.
 *
 * Quando a página do tema monta no React, useEffect roda no browser e chama
 * recordTopicVisit — assim contamos uma visita por carregamento da rota.
 *
 * Por que não contar no servidor?
 * - O enunciado pediu cookie gravado no cliente; manter aqui é direto e explícito.
 */

import { useEffect } from "react";
import type { TopicId } from "@/lib/topic-preferences";
import { recordTopicVisit } from "@/lib/topic-preferences";

export function TopicVisitTracker({ topicId }: { topicId: TopicId }) {
  useEffect(() => {
    recordTopicVisit(topicId);
  }, [topicId]);

  return null;
}
