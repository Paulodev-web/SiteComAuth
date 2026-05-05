/**
 * Exemplo de página de CONTEÚDO protegida (só entra logado).
 *
 * TopicVisitTracker dispara o incremento do cookie de preferências para o tema "politica".
 * As rotas /esportes e /lazer seguem a mesma ideia com outro topicId.
 */

import { TopicVisitTracker } from "@/components/TopicVisitTracker";

export default function PoliticaPage() {
  return (
    <>
      <TopicVisitTracker topicId="politica" />
      <article>
        <h1 className="text-3xl font-semibold tracking-tight">Política</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Cobertura das decisões que moldam o país: Congresso, executivo e
          agenda democrática.
        </p>
        <section className="mt-8 space-y-4 text-zinc-700 dark:text-zinc-300">
          <h2 className="text-xl font-medium">Em foco</h2>
          <p>
            Reformas em tramitação, debates sobre políticas públicas e o impacto
            das eleições municipais nas capitais. Acompanhe análises equilibradas
            e fatos contextualizados.
          </p>
          <p>
            Esta página incrementa o cookie de preferências sempre que você a
            visita, ajudando o sistema a destacar conteúdos alinhados ao seu
            interesse quando você voltar.
          </p>
        </section>
      </article>
    </>
  );
}
