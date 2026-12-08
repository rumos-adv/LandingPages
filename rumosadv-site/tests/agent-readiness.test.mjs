import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onRequest, wantsMarkdown, htmlToMarkdown, shouldBypassPath } from '../functions/_middleware.js';

test('agent-readiness: wantsMarkdown só ativa quando text/markdown tem prioridade >= text/html', () => {
  assert.equal(wantsMarkdown('text/markdown'), true);
  assert.equal(wantsMarkdown('text/markdown, text/html;q=0.8'), true);
  assert.equal(wantsMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false);
  assert.equal(wantsMarkdown('text/html;q=1.0, text/markdown;q=0.5'), false);
  assert.equal(wantsMarkdown(''), false);
});

test('agent-readiness: rotas técnicas e fluxos críticos ficam de fora do middleware', () => {
  assert.equal(shouldBypassPath('/api/aceites'), true);
  assert.equal(shouldBypassPath('/marcas/aceite/'), true);
  assert.equal(shouldBypassPath('/marcas/admin/analises/'), true);
  assert.equal(shouldBypassPath('/contas/admin/'), true);
  assert.equal(shouldBypassPath('/assets/rumos-site-consent.v1.2.js'), true);
  assert.equal(shouldBypassPath('/sitemap.xml'), true);
  assert.equal(shouldBypassPath('/llms.txt'), true);
  assert.equal(shouldBypassPath('/'), false);
  assert.equal(shouldBypassPath('/assessoria-empresarial/'), false);
});

test('agent-readiness: requisição HTML comum preserva HTML e adiciona Link + Vary + Content-Signal', async () => {
  const sampleHtml = '<!doctype html><html><head><title>Teste</title></head><body><main><h1>Olá</h1></main></body></html>';
  const req = new Request('https://rumosadv.com.br/divida-ativa/', {
    headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
  });
  const res = await onRequest({
    request: req,
    next: async () => new Response(sampleHtml, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }),
  });

  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /text\/html/);
  assert.match(res.headers.get('vary') || '', /Accept/i);
  assert.match(res.headers.get('link') || '', /<\/llms\.txt>; rel="describedby"/);
  assert.match(res.headers.get('link') || '', /<\/sitemap\.xml>; rel="sitemap"/);
  assert.equal(res.headers.get('content-signal'), 'search=yes, ai-input=yes, ai-train=yes');
  assert.equal(await res.text(), sampleHtml);
});

test('agent-readiness: Accept text/markdown converte página real em Markdown limpo com X-Markdown-Tokens', async () => {
  const realHtml = readFileSync(new URL('../divida-ativa/index.html', import.meta.url), 'utf8');
  const req = new Request('https://rumosadv.com.br/divida-ativa/', {
    headers: { Accept: 'text/markdown' },
  });
  const res = await onRequest({
    request: req,
    next: async () => new Response(realHtml, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }),
  });

  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'text/markdown; charset=utf-8');
  assert.match(res.headers.get('vary') || '', /Accept/i);
  assert.match(res.headers.get('link') || '', /<\/llms\.txt>; rel="describedby"/);
  const tokens = Number(res.headers.get('x-markdown-tokens'));
  assert.ok(Number.isFinite(tokens) && tokens > 100);

  const md = await res.text();
  assert.match(md, /^---/);
  assert.match(md, /url: https:\/\/rumosadv\.com\.br\/divida-ativa\//);
  assert.match(md, /# /);
  assert.doesNotMatch(md, /<script|<style|<svg/i);
});

test('agent-readiness: htmlToMarkdown converte tabelas e FAQ corretamente', () => {
  const html = `<!doctype html><html><head><title>Guia</title><meta name="description" content="Resumo curto"><link rel="canonical" href="https://rumosadv.com.br/guia/"></head><body><main><h1>Título</h1><table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table><details><summary>Pergunta?</summary><div>Resposta clara.</div></details></main></body></html>`;
  const md = htmlToMarkdown(html, 'https://rumosadv.com.br/guia/');
  assert.match(md, /\| A \| B \|/);
  assert.match(md, /\| --- \| --- \|/);
  assert.match(md, /\| 1 \| 2 \|/);
  assert.match(md, /### Pergunta\?/);
  assert.match(md, /Resposta clara\./);
});
