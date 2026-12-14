(() => {
'use strict';
const el=id=>document.getElementById(id), val=id=>el(id).value, choice=id=>el(id).selectedOptions[0].textContent;
const gov='https://www.gov.br/pt-br/servicos/';
const links={
  receita:['Comprovação na Receita Federal',gov+'comprovar-regularidade-para-liberar-emissao-de-certidao'],
  pgfn:['Serviços para certidão na PGFN',gov+'liberar-emissao-de-certidao-de-regularidade-fiscal-perante-a-pgfn'],
  fiscal:['Consulta de pendências',gov+'consultar-dividas-e-pendencias-fiscais'],
  emitir:['Emissão oficial',gov+'emitir-certidao-de-regularidade-fiscal'],
  preg:['Prazo no pregão para ME e EPP','/artigos/licitacao-me-epp-certidao-fiscal-prazo/']
};
const labels=['Exigência recebida e data de entrega','Mensagem de impedimento com a data da tentativa','Relatório de situação fiscal atualizado','Termos e comunicações do banco','Edital, ata, convocações e recibos do sistema','Exigências do cliente ou fornecedor por escrito','Identificação da inscrição e extrato da PGFN','Guia e comprovante com período, código e data','Extrato da negociação, parcelas pagas e débitos incluídos','Recibo da declaração e de eventual retificação','Decisão, número do processo ou comprovante do depósito','Termo de garantia e registro da aceitação judicial, se houver','Certidão emitida, com data de validade e código de controle','Protocolo ou resposta do órgão, se houver'];
const steps=['Confira o código e o período de cada item do relatório.','Compare os dados da guia paga com os da cobrança. Uma diferença no período ou no código pode explicar a falta de vinculação.','O pedido de parcelamento foi efetivado? Confira a situação do acordo, o que ele abrange e se há parcelas em aberto.','Compare o período da declaração apontada com o recibo. Verifique com o contador se a informação foi processada.','Confira com o advogado quais débitos a decisão ou o depósito alcança e se já houve registro no órgão competente.','Peça ao advogado para conferir o alcance, o valor e a aceitação da garantia na execução.'];
function make(tag,text,parent) {
 const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;
}
let items=[];
function refresh(){
 const selected=items.filter(i=>el('i'+i).checked);
 el('n').textContent=selected.length+' de '+items.length+' itens separados';
 el('faltam').replaceChildren();el('prontos').replaceChildren();
 el('tituloPend').textContent=selected.length===items.length?'Lista conferida. Verifique os documentos com o responsável.':'Falta separar';
 items.filter(i=>!selected.includes(i)).forEach(i=>make('li',labels[i],el('faltam')));
 if(selected.length){make('h3','Já separados',el('prontos'));const ul=make('ul','',el('prontos'));selected.forEach(i=>make('li',labels[i],ul))}
}
function render(reset=false) {
 const p=+val('pedido'),o=+val('origem'),f=+val('fato'),date=val('data');
 const checked=reset?[]:items.filter(i=>el('i'+i).checked);
 const box=el('passos');box.replaceChildren();
 const line=text=>make('p',text,box);
 const link=k=>{const a=make('a',links[k][0],make('p','',box));a.href=links[k][1]};
 el('limite').textContent=choice('pedido')+(date?' · Entrega informada para '+date.split('-').reverse().join('/')+'. Confira a contagem aplicável.':' · Confirme se existe prazo para entregar a certidão.');
 if(p===1)line('Pergunte ao banco se pode registrar um protocolo enquanto aguarda a certidão. Guarde a resposta por escrito.');
 if(p===2){line('Registre a convocação e o horário da declaração de vencedor. Em caso de ME ou EPP, confira o enquadramento e o prazo de regularização com o responsável pela licitação.');link('preg')}
 if(p===3)line('Confira a cláusula contratual, a validade exigida e se faltam outras certidões.');
 items=[0,1,2];if(p)items.push(p+2);
 make('h3',choice('origem'),box);
 if(o===5){
  items=items.filter(i=>i!==1);items.push(12);
  line('A certidão positiva com efeitos de negativa tem os mesmos efeitos legais da negativa. Confira autenticidade e validade. Se o destinatário recusar, peça o motivo por escrito.');
  link('emitir');
 }else{
  if(o===0){line('Consulte primeiro o relatório fiscal. Ele ajuda a separar pendências da Receita das inscrições na PGFN.');link('fiscal')}
  if(o===4){line('Salve a mensagem e confira se a consulta corresponde à mesma empresa. Compare a data da última regularização com a nova tentativa. Confirme o motivo antes de abrir um pedido.');link('emitir');link('receita')}
  if(f){items.push(6+f);make('h3',choice('fato'),box)}line(steps[f]);
  if(o===1||o===3){line('Para o item da Receita, confira se a regularização já foi processada. Quando a liberação automática falha ou depende de prova adicional, a Receita orienta abrir processo digital.');link('receita')}
  if(o===2||o===3){
   items.push(6);
   if(f===4)line('Na PGFN, para decisão que suspende a exigibilidade ou depósito judicial integral ainda sem reconhecimento no sistema, confira o Pedido de Revisão de Dívida Inscrita (PRDI).');
   else if(f===5)line('Para garantia integral e suficiente aceita na execução fiscal, a PGFN indica o serviço de averbação da garantia.');
   else line('A liberação de pendência perante a PGFN destina-se aos casos em que todas as pendências sob sua gestão são comprovadamente indevidas. Consulte o serviço específico antes de protocolar.');
   link('pgfn');
  }
  items.push(13);
 }
 el('fato').disabled=o===5;
 el('lista').replaceChildren();
 items.forEach(i=>{const l=make('label','',el('lista'));l.className='check';const input=make('input','',l);input.type='checkbox';input.id='i'+i;input.checked=checked.includes(i);l.append(labels[i])});
 refresh();
}
el('dados').onsubmit=e=>e.preventDefault();
el('dados').addEventListener('input',e=>{if(e.target.type==='checkbox')refresh();else render()});
el('demo').onclick=()=>{
 if((+val('pedido')||+val('fato')||+val('origem')||val('data')||el('lista').querySelector(':checked'))&&!confirm('Trocar a lista atual pelo exemplo?'))return;
 HTMLFormElement.prototype.reset.call(el('dados'));el('pedido').value=1;el('origem').value=3;el('fato').value=1;
 render(true);el('i0').checked=el('i7').checked=true;refresh();el('demoMsg').textContent='Exemplo fictício. Use Limpar para iniciar a sua lista.';
};
(el('limpar') || el('reset')).onclick=()=>{HTMLFormElement.prototype.reset.call(el('dados'));el('demoMsg').textContent='';render(true)};
el('print').onclick=()=>window.print();
el('save').onclick=()=>{
 const lines=[document.querySelector('h1').textContent,el('demoMsg').textContent,...Array.from(el('saida').querySelectorAll('h2,h3,p,li'),t=>(t.tagName==='LI'?'• ':'')+t.textContent+(t.querySelector('a')?' — '+t.querySelector('a').href:'')),document.querySelector('[rel=canonical]').href];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',lines.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='rumos-certidao-federal.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
render(true);
})();
