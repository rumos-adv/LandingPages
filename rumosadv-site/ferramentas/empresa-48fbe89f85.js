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
function show(title,lines,bad=false){
 id('titulo').textContent=title;
 id('relato').textContent=lines.filter(Boolean).join('\n\n');
 id('baixar').disabled=id('imprimir').disabled=bad;
}
let count=2;
function rows(n){
 count=n;
 for(let i=2;i<5;i++)id('linha'+i).hidden=i>=n;
 id('mais').hidden=n===5;
}
function balances(){
 const lim=cents('ordem'),same=+v('mesma'),details=[],problems=[];
 const totals=[0,0,0,0];
 const invalid=Number.isNaN(lim)||lim===0;
 id('ordem').setAttribute('aria-invalid',String(invalid));
 if(invalid)problems.push('Limite da ordem');
 for(let i=0;i<count;i++){
  const value=cents('valor'+i),state=+v('sit'+i),name='Instituição '+'ABCDE'[i];
  const bad=Number.isNaN(value)||value===0;
  id('valor'+i).setAttribute('aria-invalid',String(bad));
  if(bad)problems.push(name);
  else if(value!==null){totals[state]+=value;details.push(name+' · '+cash(value)+' · '+choice('sit'+i))}
  else if(state!==0)problems.push(name+' sem valor');
 }
 if(problems.length)return show('Confira os valores',[problems.join(', '),'Use valores positivos em reais, como 1.200,50. Para retirar uma linha, apague o valor e volte à primeira opção.'],true);
 const [active,released,judicial,unknown]=totals;
 let title='Comparação pendente',why='';
 if(same===2)why='Separe as ordens e refaça a lista para cada uma. A soma de processos diferentes não serve para medir uma única ordem.';
 else if(same!==1)why='Verifique nos autos se os lançamentos vêm da mesma ordem. Compare os saldos no mesmo horário.';
 else if(!lim||!details.length)why='Informe o limite que consta da ordem e pelo menos um valor do extrato.';
 else if(judicial||unknown)why='Há transferência judicial ou lançamento a confirmar. Confira o destino nos autos antes de calcular a diferença. Se o mesmo valor saiu do banco e entrou em juízo, registre-o uma só vez.';
 else {
  const gap=active-lim;
  title=gap>0?cash(gap)+' acima do limite informado':(gap===0?'Soma igual ao limite':cash(-gap)+' abaixo do limite informado');
  why='A comparação usa só os saldos ainda bloqueados que você incluiu. Confira os demais bancos e as liberações posteriores. A diferença aritmética, sozinha, não comprova excesso no processo.';
 }
 show(title,[why,'Origem dos lançamentos · '+choice('mesma'),lim?'Limite informado · '+cash(lim):'Limite não informado',details.join('\n'),
 details.length&&same!==2?'Ainda bloqueado · '+cash(active)+'\nJá liberado · '+cash(released)+'\nTransferido ao juízo · '+cash(judicial)+'\nA confirmar · '+cash(unknown):'',
 'Guarde a decisão, a intimação, os extratos com data e hora e os registros de liberação. Se a folha estiver próxima, separe também o vencimento e a posição de caixa. Confira o prazo nos autos sem esperar o banco devolver o valor.']);
}
function simples(){
 const doc=+v('doc'),ent=+v('ente'),type=+v('tipo'),debt=+v('divida');
 const checks=Array.from(f.querySelectorAll('input[type=checkbox]')),list=b=>checks.filter(el=>el.checked===b).map(el=>'• '+el.parentElement.textContent.trim());
 const steps=[];
 if(!doc)steps.push('Abra a comunicação completa e o anexo. Identifique se houve exclusão do regime, indeferimento de novo pedido ou aviso sobre cancelamento. Cada ato tem procedimento próprio.');
 if(doc===1){
   if(ent===1&&debt!==4)steps.push('Para o Termo de Exclusão por débitos da Receita Federal na campanha de 2026, a referência é a ciência registrada no DTE-SN. A Receita informa 90 dias para regularizar a totalidade das pendências do relatório e 20 dias úteis para contestar a exclusão. Os prazos têm finalidades diferentes e não se somam.');
   else steps.push('Confirme o motivo, o órgão, a ciência e as instruções do termo. Os prazos da campanha de exclusão por débitos da Receita não podem ser transferidos automaticamente a outro caso.');
 }else if(doc===2){
   if(type===0&&ent===1)steps.push('Para o indeferimento da opção de 2027 de empresa já em atividade, o roteiro do Comitê Gestor indica 20 dias úteis da emissão do termo da Receita para impugnar. O lembrete posterior no DTE-SN não reinicia a contagem.');
   else steps.push('Veja o prazo de impugnação no termo e as instruções do ente emissor. Pode haver mais de um indeferimento. Guarde cada um e o respectivo protocolo.');
 }else if(doc===3){
   if(type===0)steps.push('Para o pedido de opção pelo Simples de empresa em atividade em 2027, o calendário previu cancelamento de 03/11 a 20/12/2026. Ele é irretratável para o período. Identifique o pedido antes de agir. Esta página não cancela nada.');
   else steps.push('Verifique qual opção o aviso menciona e qual calendário se aplica à sua situação. Não use as datas das empresas já em atividade para decidir sobre o SIMEI ou sobre uma empresa em abertura.');
 }
 steps.push(['Para empresas já em atividade, a janela geral de opção para 2027 terminou em 15/10/2026. O prazo de regularização de pendências do pedido terminou em 30/10/2026. Confira o resultado e eventual contestação.','A opção pelo SIMEI em janeiro de 2027 vai até 29/01. Se precisar também da opção pelo Simples, o sistema gera esse pedido automaticamente ao solicitar o SIMEI. Confira os requisitos e os resultados dos dois regimes.','Empresas em início de atividade seguem procedimento próprio. Confira o registro da opção no Módulo Administração Tributária (MAT) e o roteiro do Comitê Gestor.','Identifique se é empresa em atividade, início de atividade ou retorno ao SIMEI antes de aplicar qualquer calendário.'][type]);
 steps.push(['Confira a lista por órgão e período.','Compare CNPJ, período, código de receita e data da baixa. Confira se outro débito ficou em aberto.','Separe o extrato da negociação, os débitos incluídos e a situação das parcelas no período relevante.','Verifique se a decisão ou medida alcançava a cobrança e se já produzia efeitos na data relevante.','Confira a causa indicada no documento. Regularizar uma dívida pode não resolver uma pendência de outra natureza.'][debt]);
 const left=list(false),done=list(true);
 show(done.length+' de 5 documentos conferidos',[choice('doc')+'\n'+choice('ente')+'\n'+choice('tipo')+'\n'+choice('divida'),...steps,left.length?'Falta localizar\n'+left.join('\n'):'Lista marcada. Revise cada pendência e confirme a situação atual no portal.',done.length?'Já conferidos\n'+done.join('\n'):'','Esta lista não calcula vencimento, transmite pedidos ou confirma o regime tributário.']);
}
function partner(){
 const role=+v('papel'),act=+v('ato'),newDoc=+v('assinou');
 const names=['Contrato ou título original','Averbação da saída','Aditivo ou renegociação','Cobrança ou ato judicial'];
 const dates=names.map((name,i)=>({name,date:v('d'+i)})).filter(e=>e.date).sort((a,b)=>a.date.localeCompare(b.date));
 const bad=names.some((_,i)=>!id('d'+i).validity.valid);
 if(bad)return show('Confira as datas',['Complete ou apague a data incompleta.'],true);
 const line=dates.map(e=>br(e.date)+' · '+e.name).join('\n');
 const paper=['Peça a via completa do contrato, do título e das garantias. Confira todas as páginas e os registros de assinatura.','Confira se o nome aparece apenas pela empresa ou também em cláusula de garantia ou de solidariedade. Localize os poderes de representação da época.','Separe o título que contém o aval, seus anexos e a identificação do avalizado. Não confunda o aval com a fiança.','Localize o instrumento de fiança, os limites, a vigência, as renúncias e os aditivos que você assinou.','Marque a cláusula de solidariedade e o documento em que consta a assinatura pessoal. A saída da empresa não elimina por si só uma obrigação pessoal.','Separe cada campo de assinatura e anote se aparece como representante, garantidor ou devedor em nome próprio.'][role];
 const action=['Peça a memória de cálculo e a identificação do contrato cobrado antes de negociar.','Guarde a citação completa. Identifique o título que fundamenta a execução e as pessoas indicadas como devedoras. Confira os prazos imediatamente nos autos.','Guarde o pedido de desconsideração, os fatos atribuídos a você, a decisão e a citação, se houver. Verifique se o pedido veio na ação inicial ou em incidente posterior. Confira os prazos nos autos.','Localize o processo, a ordem, a intimação e o extrato da conta pessoal. Confira a origem dos recursos e os prazos com o advogado.','Guarde a comunicação completa, o remetente e o comprovante de recebimento.'][act];
 const renewal=['Confira se houve troca do título ou acordo posterior.','Confirme com o banco a cadeia de documentos da operação.','Compare o original e o novo instrumento, inclusive em que condição assinou cada um.','Compare as operações e procure cláusulas sobre manutenção, liberação ou substituição da garantia. A ausência de nova assinatura, sozinha, não determina o resultado.'][newDoc];
 let alert=[];
 if(v('d1')&&v('d2')&&v('d2')>v('d1'))alert.push('A renegociação informada veio depois da averbação da saída. Separe a alteração societária registrada e as duas versões da operação.');
 if(v('d1')&&v('d0')&&v('d1')<v('d0'))alert.push('A saída aparece antes do contrato. Confira se a data é do instrumento original ou de uma renovação.');
 if(v('d2')&&v('d0')&&v('d2')<v('d0'))alert.push('Confira as datas. O aditivo informado antecede o contrato.');
 if(newDoc===1&&v('d2'))alert.push('Há data de renegociação, mas você marcou que não houve renegociação. Confira os campos.');
 show('Documentos para conferir',[choice('papel')+'\n'+choice('ato')+'\n'+choice('assinou'),line||'Preencha as datas disponíveis para visualizar a sequência.',...alert,action,paper,renewal,'As datas organizam os fatos. Não determinam responsabilidade, prescrição ou prazo de defesa.']);
}
function render(){[balances,simples,partner][kind]()}
function resetAll(){
 HTMLFormElement.prototype.reset.call(f);
 if(kind===0)rows(2);
 id('aviso').textContent='';
 render();
}
f.onsubmit=e=>e.preventDefault();
f.addEventListener('input',render);
f.addEventListener('change',render);
if(kind===0)id('mais').onclick=()=>{if(count<5){rows(count+1);id('valor'+(count-1)).focus();render()}};
id('demo').onclick=()=>{
 if(Array.from(f.querySelectorAll('input,select')).some(e=>e.type==='checkbox'?e.checked:e.tagName==='SELECT'?e.selectedIndex>0:e.value)&&!confirm('Trocar as informações atuais por um exemplo?'))return;
 resetAll();
 const profile=[{ordem:'30.000',mesma:1,valor0:'22.000',valor1:'15.000'},{doc:1,ente:1,tipo:0,divida:1},{papel:2,ato:0,assinou:3,d0:'2022-04-27',d1:'2023-07-11',d2:'2025-01-15',d3:'2026-12-01'}][kind];
 Object.entries(profile).forEach(([k,x])=>set(k,x));
 if(kind===1)id('ck0').checked=id('ck2').checked=true;
 id('aviso').textContent='Exemplo fictício. Selecione Limpar antes de preencher o seu caso.';
 render();
};
id('limpar').onclick=resetAll;
id('imprimir').onclick=()=>window.print();
id('baixar').onclick=()=>{
 const lines=[document.querySelector('h1').textContent,id('aviso').textContent,id('titulo').textContent,id('relato').textContent,document.querySelector('link[rel=canonical]').href];
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeff',lines.filter(Boolean).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='rumos-'+['sisbajud','simples-2027','divida-socio'][kind]+'.txt';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
render();
})();
