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

## D-002 — Página principal voltada à recuperação de contas digitais

- **Decidido em:** 14/12/2026 (a confirmar pelo Rod na redação final).
- **O que vale:** a home passa a ter como tema a recuperação de contas digitais (Instagram,
  WhatsApp, marketplaces, contas empresariais). Isso substitui a decisão de 26/11/2026
  (vitrine só com execução fiscal, dívida ativa e transação com a PGFN).
- **Sem apagar páginas:** as demais áreas continuam no ar e indexadas; muda só o que a home destaca.
- **Quem detalha:** a instância que planeja o conteúdo e o site descreve o desenho da home
  antes de publicar, e o Rod aprova.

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
- **Proibido sem aprovação do Rod:** criar folha de estilo, paleta ou família de fonte nova.
  Variar só dentro dos três modos.
- **A migrar (levantamento de 14/12):** as 26 ferramentas (`/ferramentas/rumos.css`), 7 artigos
  (`/artigos/artigos.css`) e 3 landings com Plus Jakarta Sans; cerca de 125 artigos têm o CSS
  repetido inline e devem passar a usar um CSS compartilhado.
- **Conferência automática:** `.github/workflows/visual-check.yml`. Começa só avisando;
  passa a bloquear (STRICT=1) por decisão do Rod.
- **Motivo:** o estilo das ferramentas nasceu sem passar por nenhuma regra visual e ficou
  destoando do restante do site.
