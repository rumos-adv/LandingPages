# Instruções para agentes de IA neste repositório

Antes de criar ou alterar qualquer página, leia nesta ordem `AGENTS.md`, `DECISOES.md` (especialmente D-003) e `.claude/skills/rumos-design-padrao/SKILL.md`.
Antes de qualquer outra alteração, leia **DECISOES.md**. As decisões listadas lá foram tomadas pelo
Rod, titular do site, e são vinculantes. Não as reverta por iniciativa própria. Se discordar,
explique o risco ao Rod e aguarde a resposta dele.

Resumo das decisões mais sensíveis:

- **D-001:** o site **mede por padrão, sem banner de cookies** (opt-out pelo rodapé). Não
  reintroduza consentimento prévio nem bloqueio padrão das tags.
- **D-002:** a página principal é **institucional**, com três frentes, nesta ordem: Direito digital, empresarial e patrimonial.
- **D-003 (padrão visual):** toda página nova ou alterada segue o padrão visual da Rumos
  (mesmos tokens de cor, tipografia e forma, extraídos de `/marcas/`), em um de três modos
  (urgência, institucional, informativo). `/marcas/` é só o exemplar do modo institucional:
  escolha o modo pela situação de quem lê, não por parecer com `/marcas/`.
  **Não crie folha de estilo, paleta ou fonte nova** sem aprovação do Rod. Leia a skill
  `.claude/skills/rumos-design-padrao/SKILL.md` antes de criar ou editar HTML/CSS.
  O GitHub Actions confere isso em alterações de páginas na main e em pull requests (`ferramentas/checar_visual.py`).
- **D-004 (humanização obrigatória)** — antes de submeter qualquer artigo à curadoria externa, siga a revisão de `DECISOES.md`. Aplica-se inclusive a anexos, traduções e editores de plataforma. Sem revisão, mantenha como rascunho.
- **D-005 (textos já revisados):** antes de editar os guias sobre Simples Nacional, transação PGFN ou SISBAJUD,
  ou os links para o guia do Simples, confira em `DECISOES.md` os trechos aprovados em 25/12/2026. Não os refaça
  nem abra nova revisão sem pedido do Rod.
- **D-006 (acolhimento universal):** mantenha o conteúdo gratuito e acessível a todos. O valor
  de um exemplo não determina o potencial do caso real. Qualifique no atendimento, considerando
  o prejuízo acumulado, a recorrência, o impacto e os prazos. Nunca recuse automaticamente pelo
  valor. Siga `DECISOES.md` para o encaminhamento ao WhatsApp e a avaliação de urgências.

Se você não consegue ler este repositório (por exemplo, trabalha só com instruções coladas
pelo Rod), avise o Rod e peça o conteúdo dos três arquivos antes de publicar qualquer página.
