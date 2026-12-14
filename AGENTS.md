# Instruções para agentes de IA neste repositório

Antes de qualquer alteração, leia **DECISOES.md**. As decisões listadas lá foram tomadas pelo
Rod, titular do site, e são vinculantes. Não as reverta por iniciativa própria. Se discordar,
explique o risco ao Rod e aguarde a resposta dele.

Resumo das decisões mais sensíveis:

- **D-001:** o site **mede por padrão, sem banner de cookies** (opt-out pelo rodapé). Não
  reintroduza consentimento prévio nem bloqueio padrão das tags.
- **D-002:** a página principal tem como tema a **recuperação de contas digitais**.
- **D-003 (padrão visual):** toda página nova ou alterada segue o padrão visual da Rumos
  (mesmos tokens de cor, tipografia e forma, extraídos de `/marcas/`), em um de três modos
  (urgência, institucional, informativo). `/marcas/` é só o exemplar do modo institucional:
  escolha o modo pela situação de quem lê, não por parecer com `/marcas/`.
  **Não crie folha de estilo, paleta ou fonte nova** sem aprovação do Rod. Leia a skill
  `.claude/skills/rumos-design-padrao/SKILL.md` antes de criar ou editar HTML/CSS.
  O GitHub Actions confere isso a cada push (`ferramentas/checar_visual.py`).

Se você não consegue ler este repositório (por exemplo, trabalha só com instruções coladas
pelo Rod), peça a ele o conteúdo de DECISOES.md e da skill antes de publicar qualquer página.
