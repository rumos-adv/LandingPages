(() => {
'use strict';
const id=k=>document.getElementById(k), v=k=>id(k).value.trim(), set=(k,t)=>{id(k).value=t};
const f=id('dados'), kind=Number(document.body.dataset.tool);
const choice=k=>id(k).selectedOptions[0].textContent;
const br=d=>d.split('-').reverse().join('/');
const cash=c=> (c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const cents=k=>{
 const t=v(k);
 if(!t)return null;
 if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(t))return NaN;
 const [x,y='']=t.replace(/\./g,'').split(',');
 const n=Number(x)*100+Number(y.padEnd(2,'0'));
 return n>99999999999999?NaN:n;
};
const demo=[
 {evento:2,publicacao:'2026-12-01',motivo:1,marks:[0,1,2]},
 {origem:1,corte:'2026-12-10',retido:'8.000,00',voltou:'2.000,00',credito:'5.000,00',fase:1},
 {preco:'12.500,00',pago:'5.000,00',abatido:'500,00',vence:'2026-12-03',aceite:3,marks:[0,1,3,4]},
 {renova:'2026-12-01',envio:'2026-11-10',confirma:'2026-11-12',corte:'2026-12-20',canal:2,multa:3,marks:[0,1,2,3]}
];
const fields=Array.from(f.querySelectorAll('input[type=checkbox]'));
function mark(k,b){id(k).setAttribute('aria-invalid',b?'true':'false')}
const has=k=>id('c'+k).checked;
const listed=()=>fields.filter(x=>x.checked).length;
function documents(){
 const lines=[];
 for(const [ok,title] of [[true,'Já conferido'],[false,'A conferir, se aplicável']]){
  const items=fields.filter(x=>x.checked===ok).map(x=>'• '+x.parentElement.textContent.trim());
  if(items.length)lines.push('',title,...items);
 }
 return lines;
}
function date(k){
 const s=v(k);
 const bad=!id(k).validity.valid;
 mark(k,bad);
 return bad?'Confira a data':s?br(s):'A confirmar';
}
function summary(title,rows){
 id('titulo').textContent=title;
 id('relato').textContent=rows.join('\n');
}
function brand(){
 const stage=+v('evento');
 const tips=[
 'Pesquise o número do pedido nos canais do INPI. Localize o despacho e confira se houve uma oposição. A data da mensagem recebida pode ser diferente da publicação.',
 'Essa publicação permite que terceiros apresentem oposição. Acompanhe os próximos despachos e procure a eventual notificação de uma oposição ao pedido.',
 'Confira a data da notificação oficial na RPI. A lei prevê 60 dias para se manifestar, em prazo contínuo, a partir do primeiro dia útil após a intimação. Verifique eventuais atos específicos do INPI. A manifestação é facultativa.',
 'Localize o texto do despacho. Uma exigência ou um indeferimento tem procedimento próprio. Verifique a providência e o prazo aplicáveis ao ato.'
 ];
 const reasons=[
 'Leia os fundamentos e os anexos antes de escolher quais documentos usar.',
 'Coloque os sinais lado a lado na forma apresentada ao INPI. Quais elementos distinguem a leitura e a pronúncia?',
 'Compare as especificações dos pedidos. Em que situação o mesmo consumidor poderia encontrar os dois produtos ou serviços?',
 'Separe documentos que liguem a marca ao produto e a uma data, como notas e catálogos da época. Preserve os originais.',
 'Para cada alegação, anote o fato que a outra parte afirma e o documento que ajuda a esclarecê-lo.'
 ];
 const rows=[choice('evento'),'Publicação · '+date('publicacao'),'',tips[stage]];
 if(stage===2)rows.push('',choice('motivo'),reasons[+v('motivo')]);
 else rows.push('A lista abaixo pode ser usada se houver notificação de oposição.');
 summary(listed()+' de 6 itens separados',[...rows,...documents()]);
}
function money(bank){
 const keys=bank?['retido','voltou','credito']:['preco','pago','abatido'];
 const labels=bank?['Retenção','Devolução à empresa','Pagamento no banco']:['Valor da entrega','Pagamentos','Abatimentos'];
 const n=keys.map(cents);
 const rows=bank?[choice('origem'),'Referência · '+date('corte'),choice('fase')]:[choice('aceite'),'Vencimento · '+date('vence')];
 rows.push('');
 n.forEach((x,i)=>{
  const bad=Number.isNaN(x)||(i===0&&x===0);
  mark(keys[i],bad);
  rows.push(labels[i]+' · '+(x===null?'A confirmar':bad?'Revisar valor':cash(x)));
 });
 const diff=n[0]-n[1]-n[2];
 let title;
 rows.push('');
 if(bank&&v('origem')!=='1'){
  title='Confirme o lançamento';
  rows.push([
   'Compare o extrato da credenciadora com o demonstrativo da operação. Procure a data e a referência do repasse.',
   '',
   'Uma venda vinculada em garantia pode continuar na agenda. Confirme quanto foi efetivamente retido antes de fazer a conta.',
   'Separe a ordem judicial do contrato de crédito. Confira o processo e a intimação do bloqueio quanto antes.',
   'Separe os lançamentos por contrato, repasse e período antes de somar valores.'
  ][+v('origem')]);
 }else if(n.some(Number.isNaN)||n[0]===0){
  title='Revise os valores';
  rows.push('Use, por exemplo, 1.200,50. O primeiro valor precisa ser positivo. Nos outros dois, informe zero ou um valor positivo.');
 }else if(n.includes(null)){
  title='Há valores a confirmar';
  rows.push('Preencha os três valores para fazer a conta. Use zero apenas se já conferiu que nada foi lançado.');
 }else if(diff<0){
  title='Os valores ultrapassam o total';
  rows.push('Diferença de '+cash(-diff)+'. Confira se há um lançamento repetido ou de outro período. Não há saldo calculado.');
 }else{
  title=cash(diff);
  rows.push(bank?(diff?'Valor ainda sem destino identificado. Confira as datas de processamento e a referência de cada baixa. Uma diferença, por si só, não demonstra cobrança indevida.':'Os lançamentos informados explicam a retenção. O saldo do financiamento exige conferência própria.'):(diff?'Saldo aritmético da etapa, antes de juros, multa e correção. A exigibilidade depende do contrato, da entrega e das provas.':'Os valores informados cobrem o principal desta etapa. Confira as demais obrigações antes de dar quitação.'));
 }
 if(bank){
  rows.push('',[
   'Próximo passo · Separe a agenda de vendas e os extratos do mesmo período.',
   'Antes de renegociar, peça o saldo atualizado e a identificação dos repasses que já o reduziram.',
   'Confira a citação e os prazos de defesa com o advogado desde já. A conferência do repasse pode continuar em paralelo.',
   'Registre a data da intimação. Separe os valores bloqueados em juízo dos que ficaram retidos pela operação de crédito.'
  ][+v('fase')]);
 }else{
  rows.push('',[
   'Localize o que precisava ser entregue e quem podia aprovar.',
   'Guarde a sequência de mensagens, a data, o autor e a versão a que o aceite se refere.',
   'Relacione o termo assinado à fatura correspondente e confira os poderes de quem assinou.',
   'Separe o valor reconhecido do valor em discussão. Confira o pedido de ajuste e a resposta antes de cobrar o restante.',
   'Guarde a prova do envio e confira o procedimento de aceite previsto no contrato. O silêncio exige análise do contexto.'
  ][+v('aceite')],...documents());
 }
 summary(title,rows);
}
function exitPlan(){
 const pairs=[['envio','Pedido enviado'],['confirma','Recebimento confirmado'],['renova','Renovação indicada'],['corte','Fim do acesso']];
 const known=[],missing=[];
 for(const [k,name] of pairs){
  const fmt=date(k);
  if(v(k)&&id(k).validity.valid)known.push([v(k),fmt+' · '+name]);else missing.push(name+' · '+fmt);
 }
 const rows=[...known.sort((x,y)=>x[0].localeCompare(y[0])).map(x=>x[1]),...missing,'',choice('canal'),choice('multa'),''];
 const order=v('confirma')&&v('envio')&&v('confirma')<v('envio');
 if(order)rows.push('A confirmação aparece antes do envio. Verifique se as datas pertencem ao mesmo protocolo.');
 if(v('renova')&&v('envio'))rows.push(v('envio')>=v('renova')?'O envio aparece no dia da renovação ou depois. Confira se houve aviso anterior e qual período está sendo cobrado.':'O envio antecede a renovação. Confira a antecedência contratual e se conta o envio ou o recebimento.');
 if(v('canal')!=='1')rows.push('Confira o canal previsto no contrato e preserve a resposta ou o protocolo.');
 if(v('multa')==='3')rows.push('Separe a multa das mensalidades futuras. Peça o fundamento e o período de cada parcela.');
 else if(+v('multa')<2)rows.push('Peça o detalhamento do valor e as cláusulas usadas na conta.');
 if(!has(3)||!has(4))rows.push('Priorize a cópia autorizada e um teste de importação antes do fim do acesso. Se ele já terminou, registre o que falta e solicite uma forma segura de obter os arquivos.');
 else if(!has(5))rows.push('Compare uma venda, o respectivo pagamento e os anexos com a base original.');
 else rows.push('Guarde o resultado dos testes e registre por escrito quais arquivos ainda faltam.');
 summary(order?'Confira as datas':listed()+' de 7 itens conferidos',[...rows,...documents()]);
}
function update(){[brand,()=>money(true),()=>money(false),exitPlan][kind]()}
function reset(){
 HTMLFormElement.prototype.reset.call(f);
 id('aviso').textContent='';
 update();
}
id('demo').onclick=()=>{
 reset();
 for(const [k,t] of Object.entries(demo[kind])){
  if(k==='marks')t.forEach(n=>{id('c'+n).checked=true});else set(k,t);
 }
 id('aviso').textContent='Exemplo fictício. Use Limpar para começar com seus dados.';
 update();
};
id('limpar').onclick=reset;
f.addEventListener('input',update);
f.addEventListener('change',update);
f.addEventListener('submit',e=>{e.preventDefault();update()});
id('imprimir').onclick=()=>window.print();
id('baixar').onclick=()=>{
 update();
 const t=[document.querySelector('h1').textContent,id('aviso').textContent,id('titulo').textContent,id('relato').textContent,'','Material informativo. Confira as datas e os documentos com o profissional responsável.','Rumos Advocacia · Campinas, SP',location.origin+location.pathname].join('\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',t],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='rumos-'+['oposicao-inpi','recebiveis','pagamento-parcial','saida-erp'][kind]+'.txt';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000);
};
window.addEventListener('pageshow',update);
update();
})();
