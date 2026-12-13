'use strict';
const $=id=>document.getElementById(id), mode=+document.body.dataset.tool, f=$('fields'), val=id=>$(id).value.trim(), choice=id=>$(id).selectedOptions[0].text;
const input=(k,l,p='',kind='text')=>'<label>'+l+'<input id="'+k+'" type="'+kind+'" maxlength="100" autocomplete="off" placeholder="'+p+'"></label>';
const select=(k,l,a)=>'<label>'+l+'<select id="'+k+'">'+a.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>';
const tasks=['Página do Facebook · conferir quem pode convidar pessoas','Portfólio da Meta · identificar quem aprova permissões','Instagram · testar a função combinada','Conta de anúncios · conferir o número na cobrança','Pixel e catálogo · conferir o acesso da equipe','Relatórios e faturas · localizar o histórico','Acessos antigos · conferir a retirada autorizada'];
const proof=['Aviso original e mensagem completa','Versão do anúncio ou da página antes do incidente','Vínculo da empresa com a conta','Protocolo e resposta da plataforma','Pedidos, cancelamentos e vendas em outros canais'];
const moneyLabels=['Vendas esperadas no período (R$)','Vendas realizadas no canal afetado (R$)','Vendas recuperadas em outros canais (R$)','Margem de contribuição (%)','Saldo retido, se conhecido (R$)'];
const fmt=x=>x.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
let events=[],report='',valid=false;
function init(){
 events=[];
 if(mode===1)f.innerHTML='<h2>Compare as vendas</h2><p>Use um período parecido, com os mesmos dias da semana. Conte cada pedido só uma vez. Se não recuperou vendas, informe zero.</p>'+input('period','Período analisado','Ex. 1 a 7 de dezembro')+moneyLabels.map((l,i)=>input('v'+i,l,['10.000,00','4.000,00','2.000,00','30','Opcional'][i]).replace('type="text"','type="text" inputmode="decimal"')).join('')+'<p><small>Margem de contribuição é o percentual das vendas que sobra depois dos custos e despesas variáveis, como comissão, mercadoria e frete por pedido.</small></p><button id="demo" class="alt">Usar exemplo</button><hr>';
 if(mode===2)f.innerHTML='<h2>Onde você travou?</h2>'+select('asset','Qual recurso ficou sem acesso?',['Escolha um recurso','Página do Facebook','Portfólio empresarial da Meta','Instagram','Conta de anúncios'])+select('issue','O que aconteceu?',['Selecione a situação','A agência ou o funcionário saiu','Apareceram acessos ou gastos desconhecidos','A plataforma aplicou uma restrição','Perdi o acesso à conta pessoal','Ainda não sei'])+select('access','O que você ainda consegue fazer?',['Não sei','Gerenciar as permissões','Publicar ou acompanhar relatórios','Não consigo entrar'])+select('admin','Há outro administrador conhecido com acesso?',['Não sei','Sim','Não'])+select('ticket','Você já procurou o suporte?',['Ainda não','Aguardo resposta','O chamado foi encerrado']);
 if(mode===3)f.innerHTML='<h2>O que aconteceu?</h2><p>Use apelidos para os arquivos. Inclua um evento por vez, mesmo que esteja fora de ordem.</p><div id="timeline"></div><button class="alt" id="add">+ Adicionar evento</button><hr><h2>Quais provas você tem?</h2>'+proof.map((t,i)=>select('p'+i,t,['A conferir','Original guardado','Só tenho uma cópia','Falta localizar','Não se aplica'])).join('');
 if(mode===4)f.innerHTML='<h2>Confira cada entrega</h2><p>Teste com a conta de quem vai assumir. Não compartilhe senhas.</p>'+tasks.map((t,i)=>'<fieldset><legend>'+t+'</legend>'+select('t'+i,'Situação',['A conferir','Testado e concluído','Pendente','Não se aplica'])+'<div id="more'+i+'">'+input('r'+i,'Quem vai conferir?','Ex. equipe de mídia')+input('d'+i,'Próxima conferência','','date')+'</div></fieldset>').join('');
 if(mode===3)addEventRow();render();
}
function addEventRow(){
 const k=events.length?events[events.length-1]+1:1;
 events.push(k);$('timeline').insertAdjacentHTML('beforeend','<fieldset id="e'+k+'"><legend>Registro '+k+'</legend>'+input('date'+k,'Data e hora local','','datetime-local')+input('fact'+k,'O que ocorreu?','Ex. chegou o aviso de suspensão')+input('ref'+k,'Onde está o documento?','Ex. pasta 2, arquivo aviso.pdf')+'<button class="alt" data-remove="'+k+'">Remover registro</button></fieldset>');
}
function dateBR(s){return s?s.slice(0,10).split('-').reverse().join('/')+(s.length>10?' às '+s.slice(11,16):''):'Data a definir'}
function parseBR(s){
 if(!/^(?:\d{1,12}|\d{1,3}(?:\.\d{3}){1,3})(?:,\d{1,2})?$/.test(s)&&!/^\d{1,12}\.\d{1,2}$/.test(s))return NaN;
 return Number(/^\d+\.\d{1,2}$/.test(s)?s:s.replaceAll('.','').replace(',','.'));
}
function result(title,body,ok=true){
 valid=ok;report=title+'\n\n'+body;
 let b=document.createElement('strong'),p=document.createElement('pre');b.className='big';b.textContent=title;p.textContent=body;$('out').replaceChildren(b,p);
 $('save').disabled=$('print').disabled=!valid;
}
function render(){
 if(mode===1){
 let a=moneyLabels.map((_,i)=>val('v'+i));
 if(a.slice(0,4).some(s=>!s))return result('Faltam valores','Preencha as vendas e a margem ou use o exemplo. O saldo retido é opcional.',false);
 let v=a.map(parseBR);if(!a[4])v[4]=0;
 const bad=v.findIndex(x=>!Number.isFinite(x));if(bad>=0)return result('Confira o valor',moneyLabels[bad]+'. Use números positivos ou zero, com até duas casas decimais. Exemplo: 1.250,50.',false);
 if(v[3]>100)return result('Confira a margem','Informe um percentual entre 0 e 100.',false);
 let diff=Math.round(v[0]*100)-Math.round(v[1]*100)-Math.round(v[2]*100),gap=Math.max(0,diff)/100;
 result(fmt(Math.round(gap*v[3])/100),'Contribuição estimada que deixou de entrar.\n'+(val('period')||'Período não indicado')+'\n\nReferência '+fmt(v[0])+'\nNo canal '+fmt(v[1])+'\nRecuperado '+fmt(v[2])+'\nDiferença positiva '+fmt(gap)+'\nMargem '+v[3].toLocaleString('pt-BR')+'%\n\n'+(diff<=0?'As vendas informadas cobrem a referência. Confira se contou algum pedido duas vezes.\n\n':'')+'Saldo retido à parte: '+(a[4]?fmt(v[4]):'não informado')+'.\n\nConsideramos a mesma margem em todos os canais. Compare comissões e custos antes de usar a estimativa. O cálculo não determina indenização.');
 }
 if(mode===2){
 const a=+val('asset'),i=+val('issue'),c=+val('access'),d=+val('admin'),t=+val('ticket');
 if(!a||!i)return result('Comece pelo recurso','Selecione o recurso e a situação. Se houver movimentação desconhecida, procure os canais oficiais de recuperação imediatamente.',false);
 const lines=[choice('asset')+' · '+choice('issue'),'Acesso atual: '+choice('access')+'. Outro administrador: '+choice('admin')+'.'];
 lines.push(['','Revise com a equipe o contrato, os convites antigos e o que ficou pendente na saída.','Proteja o e-mail e a conta pelos canais oficiais, revise sessões e pagamentos e avise a equipe por um canal confiável. Não aprove convites desconhecidos. Registre os alertas sem atrasar a proteção.','Guarde o aviso integral e a data. Confira a opção de revisão e os prazos exibidos no próprio painel.','Comece pela recuperação da conta pessoal no aplicativo oficial. Não envie códigos a terceiros.','Compare o último dia de uso normal com os avisos da plataforma. Veja se outra pessoa autorizada ainda entra.'][i]);
 lines.push(['','Anote o endereço da Página e confira quem pode gerenciar pessoas.','Identifique o nome e o número do portfólio e quais recursos estão vinculados.','Anote o nome de usuário e confira os avisos de alteração de e-mail e os vínculos comerciais.','Compare o identificador da conta com o relatório da campanha e a cobrança.'][a]);
 if(i!==2)lines.push(c===1?'Verifique a permissão específica do recurso antes de alterar acessos.':d===1?'Peça ao administrador conhecido que confira o seu nível de acesso, sem compartilhar credenciais.':d===2?'Reúna o histórico dos convites e os documentos que vinculam a empresa ao recurso para o suporte oficial.':'Confirme com a equipe quem ainda pode aprovar permissões.');
 lines.push(['Use a ajuda oficial no aplicativo e guarde o protocolo se abrir um chamado.','Guarde a referência do chamado e registre as respostas na mesma linha do tempo.','Guarde a resposta final e identifique o que ficou sem solução antes de pedir nova análise.'][t]);
 result(i===2?'Priorize a segurança':'O que conferir agora',lines.join('\n\n'));
 }
 if(mode===3){
 let rows=events.map(k=>[val('date'+k),val('fact'+k),val('ref'+k)]).filter(r=>r.some(Boolean)).sort((a,b)=>(a[0]||'z').localeCompare(b[0]||'z'));
 if(rows.some(x=>!x[1]))return result('Descreva o evento','Falta dizer o que aconteceu em um dos registros.',false);
 result(rows.length===1?'1 evento':rows.length+' eventos',rows.map(r=>dateBR(r[0])+' · '+r[1]+'\nFonte: '+(r[2]||'a localizar')).join('\n\n')+'\n\nDOCUMENTOS\n'+proof.map((p,i)=>p+' — '+choice('p'+i)).join('\n\n'),rows.length>0||proof.some((_,i)=>+val('p'+i)));
 }
 if(mode===4){
 let done=0,open=0,lines=tasks.map((t,i)=>{let n=+val('t'+i),need=n===0||n===2;$('more'+i).hidden=!need;if(n===1)done++;if(need)open++;return t+'\n'+choice('t'+i)+(need?' · '+(val('r'+i)||'Responsável a definir')+' · '+dateBR(val('d'+i)):'')});
 result(open+' a conferir',done+' de '+(open+done)+' testes aplicáveis concluídos.\n\n'+lines.join('\n\n'));
 }
}
f.addEventListener('input',render);f.addEventListener('change',render);
f.onclick=e=>{let b=e.target;if(b.id==='demo'){if([...f.querySelectorAll('input')].some(x=>x.value)&&!confirm('Substituir os dados pelo exemplo?'))return;['10000','4000','2000','30','500'].forEach((x,i)=>$('v'+i).value=x);$('period').value='Exemplo fictício · 7 dias'}
else if(b.id==='add'){addEventRow();$('date'+events.at(-1)).focus()}
else if(b.dataset.remove){let k=+b.dataset.remove;if((val('fact'+k)||val('ref'+k)||val('date'+k))&&!confirm('Remover este registro?'))return;$('e'+k).remove();events=events.filter(x=>x!==k)}else return;render()};
$('clear').onclick=()=>{if(confirm('Apagar o preenchimento desta página?'))init()};
$('show').onclick=()=>{render();$('report').focus();$('report').scrollIntoView({block:'start'})};
$('print').onclick=()=>window.print();
$('save').onclick=()=>{render();if(!valid)return;const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',document.querySelector('h1').textContent+'\n'+new Date().toLocaleDateString('pt-BR')+'\n\n'+report+'\n\nRumos Advocacia · Material informativo para conferência.'],{type:'text/plain;charset=utf-8'}));link.download='rumos-'+location.pathname.split('/').filter(Boolean).pop()+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)};
init();
