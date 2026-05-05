/**
 * Página tema Lazer — área protegida (layout autenticado).
 * TopicVisitTracker atualiza o cookie com topicId "lazer".
 */

import { TopicVisitTracker } from "@/components/TopicVisitTracker";

export default function LazerPage() {
  return (
    <>
      <TopicVisitTracker topicId="lazer" />
      <article>
        <h1 className="text-3xl font-semibold tracking-tight">Lazer</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Cultura, entretenimento e ideias para o seu tempo livre.
        </p>
        <section className="mt-8 space-y-4 text-zinc-700 dark:text-zinc-300">
          <h2 className="text-xl font-medium">Experiências</h2>
          <p>
            Estreias no cinema, festivais, roteiros de viagem e dicas de
            bem-estar. Um espaço para inspirar a próxima saída ou maratona de
            séries.
          </p>
          <p>
            Ao navegar aqui, registramos sua preferência via cookie para exibir
            chamadas personalizadas quando você entrar novamente.
          </p>
        </section>
      </article>
    </>
  );
}
