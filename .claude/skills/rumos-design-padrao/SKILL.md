---
name: rumos-design-padrao
description: Padrão visual obrigatório do site rumosadv.com.br. Use ao criar ou editar qualquer HTML ou CSS do repositório (páginas de serviço, artigos, ferramentas, páginas em outros idiomas).
---

# Padrão visual Rumos (decisão D-003)

Leia `DECISOES.md` antes de escrever HTML/CSS.

**Como ler este padrão:** há uma base comum (tokens abaixo, extraídos de `/marcas/`) e três modos de
layout. `/marcas/` é o exemplar do modo *institucional*; não é o modelo de toda página. Escolha o
modo pela situação de quem lê: com pressa → urgência; ponderando → institucional; buscando
informação → informativo. Usar o modo de urgência ou o informativo quando a situação pedir é o
esperado, não uma exceção.

## Regras
1. Use só os tokens abaixo (valem para os três modos). Não crie paleta, folha de estilo nem família de fonte nova sem aprovação do Rod.
2. Escolha **um** de três modos e não misture.
3. Mantenha em toda página: cabeçalho e rodapé do padrão, botão de WhatsApp, medição conforme D-001.
4. Dúvida visual: pergunte ao Rod antes de publicar. Não "melhore" o padrão por iniciativa própria.

## Tokens (extraídos de /marcas/)
- Cores: `--bg #fbfaf9`, `--bg-alt #f4f1ee`, `--fg #223a23`, `--fg-soft #4a5d4a`, `--muted #6b7565`,
  `--primary #3d6420` (hover `#2e4c18`), `--secondary #3f2b56` (hover `#2f1f40`), `--accent #eee9f3`,
  `--warn #8a3a2a` (`--warn-bg #faeee9`), `--ok #2d7a3e` (`--ok-bg #e9f5ec`), `--border #e5e0d9`,
  `--whatsapp #25d366` (hover `#1ebe5d`).
- Tipografia: títulos `"Cormorant Garamond"`; corpo de leitura `"EB Garamond"`; interface `"Archivo"`.
- Forma: `--radius 8px`, `--radius-lg 14px`, largura máxima `1120px`.
- Sombras: `0 1px 2px / 0 4px 16px / 0 12px 32px` em `rgba(34,58,35, .05/.08/.12)`.

## Os três modos
| Modo | Quando | Como |
|---|---|---|
| Urgência | conta bloqueada, liminar, produto digital | título grande e curto, contraste alto, WhatsApp visível sem rolar; pode usar Plus Jakarta Sans no título, mantendo verde e roxo. Referência: `/instagram-suspenso/` |
| Institucional | empresarial, contratos, marcas, societário | tom sereno, hero com foto ou fundo escuro, CTA dourado discreto. Referência: `/marcas/`, `/societario/` |
| Informativo | artigos e ferramentas | base clara, texto à esquerda, caixa de resposta objetiva no topo, sem vender o escritório; alternar com o fundo escuro só quando houver razão. Referência: a definir na unificação (hoje não há artigo no padrão claro; `/artigos/artigos.css` está em migração) |

## Conferência
`python3 ferramentas/checar_visual.py arquivo.html` avisa de folha de estilo, fonte ou cor fora do padrão. O GitHub Actions roda o mesmo a cada push.

## Em migração (não copiar como modelo)
`/ferramentas/rumos.css` (verde-azulado, system-ui) e `/artigos/artigos.css` (Georgia). Ver D-003.
