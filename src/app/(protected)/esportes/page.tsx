/**
 * Página tema Esportes — área protegida (layout autenticado).
 * TopicVisitTracker atualiza o cookie com topicId "esportes" (contagem de visitas).
 */

import { TopicVisitTracker } from "@/components/TopicVisitTracker";

export default function EsportesPage() {
  return (
    <>
      <TopicVisitTracker topicId="esportes" />
      <article>
        <h1 className="text-3xl font-semibold tracking-tight">Esportes</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Futebol, modalidades olímpicas e o calendário dos grandes campeonatos.
        </p>
        <section className="mt-8 space-y-4 text-zinc-700 dark:text-zinc-300">
          <h2 className="text-xl font-medium">Rodada e rankings</h2>
          <p>
            Confira os destaques da rodada, lesões importantes e a disputa nas
            pontas das tabelas. Área pensada para quem acompanha placares e
            bastidores com o mesmo interesse.
          </p>
          <p>
            Cada visita a esta seção atualiza seu perfil de navegação armazenado
            em cookie para sugestões futuras no portal.
          </p>
        </section>
      </article>
    </>
  );
}
