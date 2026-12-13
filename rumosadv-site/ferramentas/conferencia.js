(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const form = byId('dados'), result = byId('resultado'), save = byId('salvar');
  const value = id => byId(id).value.trim();
  const kind = document.body.dataset.tool;
  const cash = cents => (cents / 100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const area = n => (n / 100).toLocaleString('pt-BR',{maximumFractionDigits:2}) + ' m²';
  const shortDate = d => d.split('-').reverse().join('/');
  const localDate = new Date();
  localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
  const today = localDate.toISOString().slice(0,10);
  const checks = Array.from(form.querySelectorAll('input[type=checkbox]'));
  const amounts = Array.from(form.querySelectorAll('[inputmode=decimal]'));
  // Inteiros em centavos ou centésimos de m². Campo vazio significa dado desconhecido.
  function read(el) {
    const raw = el.value.trim();
    if (!raw) return null;
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(raw)) return NaN;
    const [whole, fraction=''] = raw.replace(/\./g,'').split(',');
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2,'0'));
    return cents > 99999999999999 || (el.hasAttribute('data-positive') && !cents) ? NaN : cents;
  }
  function display(title, parts, error=false) {
    byId('titulo').textContent = title;
    result.textContent = parts.filter(Boolean).join('\n\n');
    save.disabled = byId('imprimir').disabled = error;
  }
  function capag() {
    const d = value('data'), point = value('objeto');
    const invalid = d > today || byId('data').validity.badInput;
    byId('data').setAttribute('aria-invalid',String(invalid));
    if (invalid) return display('Confira a data',['Use uma data de ciência válida, até hoje. Se ainda não a localizou, deixe o campo em branco.'],true);
    const line = [
      'Compare o resultado salvo no REGULARIZE com os dados da empresa. Em qual linha aparece a primeira divergência?',
      'Classificação. Separe a memória de cálculo e peça ao profissional que explique como a estimativa da empresa se relaciona com a classificação questionada.',
      'Valores de origem. Para cada valor, anote o período, a fonte usada pela PGFN, o número que a empresa apurou e o documento de suporte.',
      'Classificação e valores. Reconcilie os números de origem antes de discutir o efeito deles na classificação.'
    ][point];
    const items = checks.filter(c=>!c.checked);
    const group = Array.from(form.querySelectorAll('fieldset')).map(f => {
      const missing = items.filter(c=>f.contains(c));
      return missing.length ? f.querySelector('legend').textContent + '\n' + missing.map(c=>'• '+c.parentElement.textContent.trim()).join('\n') : '';
    });
    display((checks.length-items.length)+' de '+checks.length+' itens conferidos',[
      d ? 'Ciência informada em '+shortDate(d)+'. Confira o prazo no procedimento.' : 'Localize a data de ciência no REGULARIZE antes de prosseguir.',
      'A PGFN informa prazo de 30 dias a partir da ciência da CAPAG que se quer revisar. Esta lista não calcula o vencimento nem protocola o pedido.',
      line, items.length ? 'Ainda falta conferir' : 'Você marcou todos os itens. Confira se os documentos correspondem ao período pedido e se há exigências adicionais no formulário atual.',
      ...group, checks.some(c=>c.checked) ? 'Já conferidos\n'+checks.filter(c=>c.checked).map(c=>'✓ '+c.parentElement.textContent.trim()).join('\n') : '',
      'Veja com o contador se há outros anexos pertinentes, como extratos e relação de credores. A PGFN pode pedir esclarecimentos.'
    ]);
  }
  const costs = ['Escritura','Certidões','Registro de imóveis','Honorários','Outras despesas'];
  function compare(data) {
    const base = data.base, tax = base === null ? null : Math.round(base * 4 / 100);
    const quotes = ['a','b'].map((prefix,i) => {
      const vals = costs.map((_,j)=>data[prefix+j]);
      const sum = vals.reduce((a,b)=>a+(b || 0),0);
      const count = vals.filter(v=>v!==null).length;
      return {sum,count,summary:'Orçamento '+(i?'B':'A')+' · '+count+' de 5 rubricas\n'+
        costs.map((c,j)=>c+' — '+(vals[j]===null?'a confirmar':cash(vals[j]))).join('\n')+
        (count ? '\nSubtotal informado sem imposto — '+cash(sum) : '')+
        (count===5 && tax!==null?'\nSoma com ITCMD estimado — '+cash(sum+tax):'')};
    });
    const [a,b] = quotes;
    const gap = Math.abs(a.sum-b.sum), full = a.count===5 && b.count===5;
    const diff = costs.filter((_,i)=>(data['a'+i]===null)!==(data['b'+i]===null));
    const title = full ? (gap?cash(gap)+' de diferença':'Mesma soma nas duas propostas') : 'Comparação em aberto';
    display(title,[
      full ? (gap ? 'A soma de '+(a.sum<b.sum?'A':'B')+' é menor. Confira se as duas propostas cobrem os mesmos atos.' : 'Compare o que cada profissional incluiu e a forma de pagamento.') :
        (diff.length?'Só uma proposta informa estes itens — '+diff.join(', ')+'. Complete as lacunas antes de comparar.':'Preencha as duas colunas. Use zero apenas para itens sem custo adicional confirmado.'),
      tax===null ? 'ITCMD em aberto. A comparação considera só as despesas informadas.' : 'ITCMD estimado em SP — '+cash(tax)+' (4% sobre a base informada de '+cash(base)+'). Mesmo imposto nas duas colunas.',
      a.summary,b.summary,
      'Antes de escolher, pergunte se o orçamento inclui o registro da partilha. Se alguém mora longe, confira como será a assinatura e se haverá gasto com procuração.',
      'Simulação simples. Não verifica a base fiscal, isenções, descontos, multa, juros nem a possibilidade de inventário em cartório.'
    ]);
  }
  function property(data) {
    const {iptu,mat,cco} = data;
    const d = iptu!==null && mat!==null ? iptu-mat : null;
    const bank = [
      'Se houver financiamento, pergunte quais documentos o banco vai conferir antes da avaliação.',
      'Peça ao banco a lista de documentos e pergunte se a vistoria já apontou alguma diferença. Registre o prazo combinado para a venda.',
      'Guarde a exigência por escrito, a data e o prazo de resposta. Pergunte qual documento e qual metragem o banco quer ver esclarecidos.',
      'Mesmo sem financiamento, combine com o comprador quais documentos serão apresentados e em que momento.'
    ][value('banco')];
    const match = cco===null || d===null ? '' : cco===iptu && cco===mat ? 'As três áreas informadas coincidem.' : cco===iptu ? 'O certificado coincide com o IPTU. Localize na matrícula a averbação correspondente à obra indicada no certificado.' : cco===mat ? 'O certificado coincide com a matrícula. Confira no cadastro municipal o ano e o critério de medição.' : 'A área do certificado difere das outras duas. Verifique se houve ampliação posterior e se os documentos se referem à mesma construção.';
    display(d===null?'Faltam dados para comparar':d===0?'IPTU e matrícula coincidem':area(Math.abs(d))+' a mais '+(d>0?'no IPTU':'na matrícula'),[
      'Área construída\nIPTU — '+(iptu===null?'a localizar':area(iptu))+'\nMatrícula — '+(mat===null?'a localizar':area(mat))+'\nCertificado — '+(cco===null?'não informado':area(cco)),
      iptu===null?'Confira o campo de área construída no cadastro municipal. Evite usar a área do terreno.':'',
      mat===null?'Leia também as averbações da matrícula atualizada. Se só encontrar o terreno, confirme com o registro se a construção está averbada. Não anote zero.':'',
      d!==null && d!==0?'Compare as datas e os critérios de medição. Uma varanda fechada ou uma edícula podem explicar parte da diferença. Confira a planta com o responsável técnico.':'',
      cco===null?'Procure o certificado de conclusão ou Habite-se e confira qual etapa da obra ele abrange.':match,
      bank,'A diferença é aritmética. Mesmo áreas iguais não confirmam regularidade ou aprovação do crédito.'
    ]);
  }
  function update() {
    if(kind==='capag') return capag();
    const data = {}, bad = [];
    for(const el of amounts) {
      const n = read(el);
      const invalid = Number.isNaN(n);
      el.setAttribute('aria-invalid',String(invalid));
      if (invalid) bad.push(el.getAttribute('aria-label'));
      data[el.id]=n;
    }
    if (bad.length) return display('Confira o preenchimento',[bad.join(' · '),'Use o formato brasileiro, até duas casas decimais e sem símbolos. Exemplo: 1.200,50. Áreas e base tributável precisam ser positivas.'],true);
    if (kind==='inventario') compare(data); else property(data);
  }
  function reset() { form.reset(); byId('aviso').textContent=''; update(); }
  form.addEventListener('input',update);
  form.addEventListener('change',update);
  form.addEventListener('submit',e=>e.preventDefault());
  byId('limpar').onclick=reset;
  byId('imprimir').onclick=()=>window.print();
  if (byId('data')) byId('data').max=today;
  byId('exemplo').onclick=()=>{
    if(Array.from(form.elements).some(e=>e.tagName==='INPUT'&&(e.type==='checkbox'?e.checked:e.value)||e.tagName==='SELECT'&&e.selectedIndex>0) && !window.confirm('Substituir o preenchimento atual pelo exemplo?')) return;
    reset();
    if(kind==='capag') { byId('objeto').value='2'; [0,2,4].forEach(i=>checks[i].checked=true); }
    else if(kind==='inventario') {
      Object.entries({base:'600.000',a0:'4.000',a1:'350',a2:'1.800',a4:'0',b0:'4.000',b1:'350',b4:'0'}).forEach(([key,v])=>byId(key).value=v);
    } else { byId('iptu').value='110';byId('mat').value='70';byId('cco').value='110';byId('banco').value='2'; }
    byId('aviso').textContent='Exemplo fictício carregado. Use Limpar para começar do zero.';
    update();
  };
  save.onclick=()=>{
    const contents = ['Rumos Advocacia',document.querySelector('h1').textContent,byId('aviso').textContent,byId('titulo').textContent,result.textContent,document.querySelector('link[rel=canonical]').href].filter(Boolean).join('\n\n');
    const a = document.createElement('a');
    a.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:'text/plain;charset=utf-8'}));
    a.download='rumos-'+kind+'.txt';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  };
  update();
})();
