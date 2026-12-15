// node --test rumosadv-site/tests/artigos-medicao.test.mjs
// Só lê o site local. Não abre páginas nem chama o WhatsApp ou os provedores.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const norm = path => (path.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/').replace(/^\/assessoria\.html$/, '/assessoria');
const registry = JSON.parse(read('assets/rumos-site-consent.v1.2.js').match(/var ROUTES\s*=\s*(\{[^;]+\});/)[1]);
const index = read('artigos/index.html');
const cards = [...index.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)].map(m => norm(m[1].match(/<h3[^>]*>\s*<a\b[^>]*href="([^"]+)"/i)[1]));
const schema = JSON.parse(index.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const listed = schema.mainEntity.itemListElement.map(item => norm(new URL(item.url).pathname));

test('Os artigos do índice visual e do JSON-LD recebem uma única medição pelo controlador', () => {
  assert.ok(cards.length);
  assert.equal(cards.length, new Set(cards).size);
  assert.deepEqual(cards, listed);
  for (const path of cards) {
    assert.match(path, /^\/(?:artigos|es|en)\/[a-z0-9-]+$/);
    assert.equal(registry[path], 'gtm', path);
    const page = read(path.slice(1) + '/index.html');
    const scripts = page.match(/<script\b[^>]*\bsrc="\/assets\/rumos-site-consent[^>]*>/g) || [];
    assert.equal(scripts.length, 1, path);
    assert.match(scripts[0], /data-article-service="[^"]+"/, path);
    assert.match(scripts[0], /data-measurement="gtm"/, path);
    assert.doesNotMatch(page, /event\s*:\s*['"](?:article_view|whatsapp_click)['"]/, path);
    const links = page.match(/<a\b[^>]*href="https:\/\/wa\.me\/[^"]*"[^>]*>/g) || [];
    assert.ok(links.length, path);
    for (const link of links) assert.match(link, /data-wa-source="[^"]+"/, path);
    assert.ok(page.includes('href="https://rumosadv.com.br' + path + '/"'), path);
  }
});

test('Os endereços da política correspondem ao cadastro e o Instagram só mede a origem local', () => {
  const policy = read('politica-de-privacidade/index.html').split('id="bloqueio-privacidade-title"')[1].split('</section>')[0];
  const routes = [...policy.matchAll(/<li>\s*<a href="(\/[^"]*)"/g)].map(m => norm(m[1]));
  assert.deepEqual(routes.sort(), Object.keys(registry).sort());
  assert.equal(registry['/instagram-suspenso'], 'origin');
  const instagram = read('instagram-suspenso/index.html');
  assert.match(instagram, /data-measurement="origin"/);
  assert.doesNotMatch(instagram, /\(Ref\. |rumos_lead/);
});
