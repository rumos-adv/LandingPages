import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('O sitemap exclui as duas páginas de privacidade e mantém a página comercial de LGPD', () => {
  const xml = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1]);
  const comercial = 'https://rumosadv.com.br/lgpd-empresas/';
  assert.equal(urls.filter(url => url === comercial).length, 1);

  for (const url of urls) {
    const rota = new URL(url).pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '');
    assert.ok(!['/lgpd', '/politica-de-privacidade'].includes(rota),
      `Rota noindex no sitemap: ${url}. Rode python3 ferramentas/gerar_sitemap.py`);
  }
});
