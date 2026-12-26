# Decisões do titular (Rod) — vinculantes para todas as IAs

Decisões tomadas por Dr. Rodrigo Moura Silva, titular do site e da Rumos Advocacia.
Qualquer IA (Claude, Codex/ChatGPT, Grok ou outra) que trabalhe neste repositório deve
respeitá-las. Não reabra, não reverta e não "corrija" estas decisões por iniciativa própria,
nem por considerar a alternativa mais conservadora. Se achar que há um risco relevante,
descreva o risco ao Rod e aguarde a resposta dele, sem alterar o site.

## D-001 — Medição sem aviso de cookies (opt-out), enquanto o tráfego for pequeno

- **Decidido em:** 31/10/2026; **reafirmado em:** 04/11/2026, depois de ter sido revertido em 01/11/2026.
- **O que vale:** as páginas medem por padrão (Google Tag Manager, Google Analytics, Clarity,
  Google Ads, Meta Pixel), sem banner nem consentimento prévio. Quem quiser recusar usa
  "Preferências de privacidade" no rodapé, e a recusa é respeitada.
- **Implementação vigente:** `rumosadv-site/assets/rumos-site-consent.v1.2.js`
  (sem escolha registrada, mede por padrão; recusas registradas continuam valendo).
  A seção 8 da Política de Privacidade descreve esse funcionamento.
- **Motivo:** o escritório está no início, com pouco tráfego, e precisa dos dados de
  medição para avaliar campanhas. Com consentimento prévio, quase nenhum visitante era
  medido e o Google Ads registrava zero conversões.
- **Ciência do risco:** o Rod foi informado (31/10/2026) de que o guia de cookies da ANPD
  recomenda consentimento para cookies de publicidade e de que o regime de agente de
  pequeno porte não dispensa a base legal. Ele decidiu assim mesmo. A decisão é dele.
- **Quando revisar:** só por decisão expressa do Rod, quando o tráfego crescer. Até lá, não
  reintroduza banner, consentimento prévio (opt-in), bloqueio padrão de tags nem script de
  consentimento novo.

## D-002 — Página principal institucional, com três frentes

- **Decidido em:** 26/12/2026. Substitui a versão de 14/12/2026 (home voltada a contas digitais) e a de
  26/11/2026 (home só com execução fiscal, dívida ativa e PGFN).
- **O que vale:** a home apresenta três frentes, nesta ordem: **Direito digital**, **Direito empresarial** e **Direito patrimonial** (com inventário).
  O título é "Seu caso merece atenção pessoal." Há um atalho para quem tem prazo ou bloqueio em andamento.
- **Direito tributário:** fica dentro de empresarial e reúne execução fiscal/PGFN e isenção de IR por doença grave. O prazo do
  edital termina em 29/01/2027; depois dessa data, retire o aviso ou proponha outro ao Rod.
- **Fora da home:** divórcio, dissolução de união estável e pensão não aparecem na home. Continuam no ar e nas demais páginas.

## D-003 — Padrão visual único da Rumos, com três modos

- **Decidido em:** 14/12/2026.
- **Base comum:** os tokens (cores, tipografia, forma) vêm de `/marcas/`. Essa página é também
  o exemplar do modo institucional, mas **não é o único layout permitido**: os três modos abaixo
  são igualmente válidos. Detalhes na skill `.claude/skills/rumos-design-padrao/SKILL.md`.
- **Três modos, no mesmo conjunto de tokens:**
  1. **Urgência** — para quem está com a conta bloqueada e quer decidir agora
     (ex.: `/instagram-suspenso/`). Título grande, contraste alto, WhatsApp à vista.
  2. **Institucional** — para quem pondera (empresarial, contratos, marcas, societário).
  3. **Informativo** — para artigos: base clara, com alternância para o fundo escuro quando
     fizer sentido; as ferramentas seguem o mesmo CSS com layout utilitário.
- **Rosto e friso em todas as páginas (Rod, 26/12/2026):** toda página pública mostra o retrato do
  Dr. Rodrigo (de paletó, com gravata e terno visíveis, aro dourado `#c9a25e`) e o friso dourado em
  degradê na base do cabeçalho. O código fica em `<style id="rumos-comum">`, copiado em página nova.
  Sem retrato: 404, painéis internos, contratação, aceite, pagamento e briefing.
- **Proibido sem aprovação do Rod:** criar folha de estilo, paleta ou família de fonte nova.
  Variar só dentro dos três modos.
- **A migrar (levantamento de 14/12):** as 26 ferramentas (`/ferramentas/rumos.css`), 7 artigos
  (`/artigos/artigos.css`) e 3 landings com Plus Jakarta Sans; cerca de 125 artigos têm o CSS
  repetido inline e devem passar a usar um CSS compartilhado.
- **Conferência automática:** `.github/workflows/visual-check.yml`. Começa só avisando;
  passa a bloquear (STRICT=1) por decisão do Rod.
- **Motivo:** o estilo das ferramentas nasceu sem passar por nenhuma regra visual e ficou
  destoando do restante do site.

## D-004 — Humanização antes da curadoria externa

Decisão de 14/12/2026. Vale para qualquer artigo destinado a aprovação, curadoria ou publicação por terceiros, inclusive Migalhas, Jusbrasil, portais setoriais e suas versões traduzidas. Revise também a mensagem de apresentação e o anexo efetivo.

1. Confira o público, as regras editoriais, o ineditismo e as exigências do veículo sobre autoria e uso de IA.
2. Reescreva a abertura a partir de uma situação concreta. Explicite a tese, corte clichês e repetições e use a linguagem do leitor. Não invente experiências, opiniões pessoais, casos ou falas do autor.
3. Faça uma segunda leitura crítica da versão final. Confira naturalidade, originalidade, precisão jurídica, fontes primárias, datas e sigilo. Destaque para Rodrigo as afirmações em primeira pessoa que dependem de validação.
4. Quando houver avaliador gratuito adequado ao idioma e à confidencialidade, registre o resultado real e suas limitações. Caso contrário, registre a triagem automatizada como pendente. Pontuação não prova autoria nem substitui revisão. Não exponha inéditos ou dados privados a serviços externos sem autorização.
5. Registre em controle privado o veículo, a versão, a data, os ajustes e as pendências. Mantenha o texto como rascunho até concluir a revisão editorial. Se mudar o texto, revise a versão que será submetida. Só envie ou submeta com autorização expressa de Rodrigo.

Não coloque inéditos, dados de clientes ou relatórios privados neste repositório público.

## D-005 — Textos revisados em 25/12/2026: não refazer

Decisão de 25/12/2026. Os textos abaixo foram comparados com o original, conferidos em fontes oficiais e aprovados pelo Rod. Não os reescreva, não reverta e não abra nova revisão por iniciativa própria, nem para melhorar SEO, estilo ou cliques.

| Página | O que está aprovado | Commit |
|---|---|---|
| `/artigos/excluida-simples-nacional-2027-dividas-o-que-fazer/` | H1, abertura, último parágrafo de "O que aconteceu em 2026", trecho sobre 20 de dezembro, perguntas 2 e 4 e os dados estruturados correspondentes. O título HTML e a descrição antigos foram mantidos de propósito | `76532d6` |
| `/artigos/transacao-pgfn-2026-descontos-parcelas/` | Respostas sobre o desconto máximo e sobre o limite de 65% ou 70%, que distinguem capacidade de pagamento e pequeno valor | `76532d6` |
| `/artigos/transacao-pgfn-2026-descontos-parcelas/` | Título HTML com o prazo de 29/01/2027. O H1 com redação diferente é intencional | `3c95ded` |
| `/artigos/` e três artigos sobre PGDAS-D, DAS e Sefaz-SP | Texto do link para o guia do Simples, igual ao H1 atual | `ccfa3ef` |
| `/artigos/conta-empresa-bloqueada-sisbajud/` | Descrição, repetida nos metadados sociais e nos dados estruturados | `f48849f` |

**Exceção conhecida:** `/artigos/simples-caixa-dezembro-2026-repasse-janeiro-2027/` ainda usa o título antigo no link para o guia do Simples. Não é esquecimento. A troca aguarda liberação do Rod.

**Quando rever:**

- **Título da PGFN:** vence às 19h (Brasília) de 29/01/2027, ou antes, se houver prorrogação. Nessa data, avise o Rod e proponha o texto novo.
- **Qualquer um deles:** se surgir norma nova, erro jurídico ou link quebrado. Mostre a fonte ao Rod e aguarde a resposta antes de alterar.

Esta decisão protege só os trechos listados. O restante de cada página segue as regras gerais.

## D-006 — Acolhimento universal e qualificação no atendimento

Decisão de 25/12/2026. Vale para artigos, ferramentas, links internos e fluxos de atendimento, inclusive no WhatsApp.

1. Acolha todos os visitantes. Mantenha a informação jurídica gratuita e acessível, sem exigir triagem, contato ou valor mínimo para consultar o conteúdo. Ofereça orientações e ferramentas úteis também a quem puder resolver o problema por conta própria. A clareza e a precisão das respostas fortalecem a confiança dos leitores e a autoridade da Rumos perante buscadores e assistentes de IA.
2. O valor de um exemplo didático não determina o prejuízo real do leitor. Preserve links úteis para outros conteúdos e, quando pertinente, explique como buscar atendimento. Um desconto pequeno por pedido pode se repetir em centenas de vendas.
3. Faça a qualificação comercial na etapa de atendimento. Considere o prejuízo acumulado, a recorrência, o risco de novas perdas, o impacto na atividade, a urgência, os prazos e o potencial de contratação. Se faltarem informações, pergunte pelo contexto. Nunca recuse automaticamente alguém apenas pelo valor informado.
4. Encaminhe pelo WhatsApp os casos com potencial de contratação e sinalize para avaliação humana situações urgentes ou excepcionais, inclusive quando o valor for baixo ou desconhecido. Mantenha orientações úteis disponíveis para quem não seguir para atendimento individual.
