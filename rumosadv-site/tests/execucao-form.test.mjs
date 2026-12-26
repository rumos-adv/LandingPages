import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { onRequestPost } from '../functions/api/contas/contato.js';

const html = fs.readFileSync(new URL('../execucao/index.html', import.meta.url), 'utf8');
const formScript = fs.readFileSync(new URL('../assets/rumos-form-nativo.v1.js', import.meta.url), 'utf8');

function createMockDb() {
  const rows = [];
  return {
    rows,
    prepare(sql) {
      return {
        bind(...args) {
          return {
            async first() {
              if (sql.includes('COUNT(*)')) return { n: rows.length };
              if (sql.includes('SELECT id FROM contas_contatos')) {
                return rows.find(r => r.telefone === args[0] && r.page === args[1]) || null;
              }
              return null;
            },
            async run() {
              if (sql.includes('INSERT INTO contas_contatos')) {
                rows.push({
                  id: args[0], created_at: args[1], ref: args[2], page: args[3],
                  nome: args[4], telefone: args[5], email: args[6],
                  preferencia: args[7], numero_banido: args[8], relato: args[9],
                });
              }
              return { success: true };
            },
          };
        },
      };
    },
  };
}

function bootForm(fetchImpl, fieldValues) {
  const listeners = {};
  const statusEl = {
    hidden: true, className: '', textContent: '', children: [], focused: false,
    appendChild(node) { this.children.push(node); },
    focus() { this.focused = true; },
  };
  const doneEl = {
    hidden: true, classes: new Set(), scrolled: false, focused: false,
    classList: { add(c) { doneEl.classes.add(c); } },
    scrollIntoView() { this.scrolled = true; },
    focus() { this.focused = true; },
  };
  const submitBtn = { disabled: false };
  const form = {
    hidden: false,
    attrs: {
      'data-rumos-page': 'execucao',
      'data-rumos-service': 'Defesa em execução para empresas',
    },
    getAttribute(k) { return this.attrs[k] ?? null; },
    querySelector(sel) {
      if (sel === 'button[type="submit"]') return submitBtn;
      return null;
    },
    addEventListener(ev, cb) { listeners[ev] = cb; },
    reportValidity() { return true; },
  };
  const window = { dataLayer: [] };
  const document = {
    querySelector(sel) { return sel === 'form[data-rumos-native-form]' ? form : null; },
    getElementById(id) {
      if (id === 'form-status') return statusEl;
      if (id === 'form-done') return doneEl;
      return null;
    },
    createTextNode(t) { return { type: 'text', text: t }; },
    createElement(tag) { return { tag, href: '', target: '', rel: '', textContent: '' }; },
  };
  class FakeFormData {
    get(k) { return fieldValues[k] ?? ''; }
  }
  vm.runInNewContext(formScript, { window, document, FormData: FakeFormData, fetch: fetchImpl, encodeURIComponent });
  return {
    form, statusEl, doneEl, submitBtn, window,
    async submit() {
      listeners.submit({ preventDefault() {} });
      await new Promise(r => setTimeout(r, 20));
    },
  };
}

test('execucao: usa bootstrap de consentimento (D-001), sem tracker direto e sem Tally', () => {
  assert.match(html, /<script src="\/assets\/rumos-site-consent\.v1\.2\.js\?v=20261104" data-measurement="gtm"><\/script>/);
  assert(!/googletagmanager\.com\/gtm\.js|connect\.facebook\.net|tally\.so\/embed/.test(html));
  assert.match(html, /data-rumos-native-form data-rumos-page="execucao"/);
  assert.match(html, /<h1>Sua empresa foi citada em uma execução ou teve a conta bloqueada\?<\/h1>/);
});

test('execucao: envio válido grava no D1, avisa o escritório e dispara lead_submit uma única vez', async () => {
  const db = createMockDb();
  const alerts = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    alerts.push({ url, body: JSON.parse(init.body) });
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  };
  try {
    const backendFetch = async (url, init) => {
      assert.equal(url, '/api/contas/contato');
      const req = new Request('https://rumosadv.com.br/api/contas/contato', {
        method: 'POST',
        headers: { 'content-type': 'application/json', origin: 'https://rumosadv.com.br' },
        body: init.body,
      });
      return onRequestPost({
        request: req,
        env: { ACEITES_DB: db, OWNER_ALERT_URL: 'https://alert.test/hook', OWNER_ALERT_TOKEN: 'tok' },
      });
    };

    const h = bootForm(backendFetch, {
      nome: 'Carlos Teste',
      telefone: '(19) 99999-1234',
      processo: '1000000-00.2026.8.26.0114',
      situacao: 'Empresa recebeu citação em execução',
      preferencia: 'whatsapp_outro',
      relato: 'Teste automatizado da LP de execução',
    });

    await h.submit();
    await h.submit(); // segundo disparo deve ser ignorado

    assert.equal(db.rows.length, 1);
    assert.equal(db.rows[0].page, 'execucao');
    assert.equal(db.rows[0].nome, 'Carlos Teste');
    assert.equal(alerts.length, 1);
    assert.match(alerts[0].body.text, /Defesa em execução \(empresas\)/);
    assert.equal(h.form.hidden, true);
    assert.equal(h.doneEl.classes.has('is-on'), true);

    const leads = h.window.dataLayer.filter(e => e.event === 'lead_submit');
    assert.equal(leads.length, 1);
    assert.equal(leads[0].page, 'execucao');
    assert.equal(leads[0].service, 'Defesa em execução para empresas');
    assert.equal(leads[0].method, 'native_form');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('execucao: falha de envio exibe erro com WhatsApp e não dispara lead_submit', async () => {
  const failingFetch = async () => new Response(JSON.stringify({ error: 'Serviço temporariamente indisponível.' }), { status: 503 });
  const h = bootForm(failingFetch, {
    nome: 'Carlos Teste',
    telefone: '(19) 99999-1234',
    preferencia: 'whatsapp_outro',
  });

  await h.submit();
  assert.equal(h.form.hidden, false);
  assert.equal(h.statusEl.hidden, false);
  assert.equal(h.statusEl.className, 'error');
  const waLink = h.statusEl.children.find(c => c.tag === 'a');
  assert(waLink, 'Deve oferecer link de WhatsApp em caso de falha');
  assert.match(waLink.href, /^https:\/\/wa\.me\/5519989119770\?/);
  assert.equal(h.window.dataLayer.filter(e => e.event === 'lead_submit').length, 0);
});
