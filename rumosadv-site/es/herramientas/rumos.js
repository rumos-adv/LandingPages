'use strict';
const $=id=>document.getElementById(id), mode=+document.body.dataset.tool, f=$('fields'), val=id=>$(id).value.trim(), choice=id=>$(id).selectedOptions[0].text;
const input=(k,l,p='',kind='text')=>'<label>'+l+'<input id="'+k+'" type="'+kind+'" maxlength="100" autocomplete="off" placeholder="'+p+'"></label>';
const select=(k,l,a)=>'<label>'+l+'<select id="'+k+'">'+a.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>';
const tasks=['Página de Facebook · Comprobar quién puede invitar a otras personas','Portafolio comercial de Meta · Identificar quién aprueba los permisos','Instagram · Probar la función acordada','Cuenta publicitaria · Comparar el identificador con la factura','Píxel y catálogo · Revisar el acceso del equipo','Informes y facturas · Localizar el historial','Equipo anterior · Confirmar la retirada de los permisos acordados'];
const proof=['Aviso original y mensaje completo','Anuncio o página antes del incidente','Documentos que vinculan a la empresa con la cuenta','Número de caso y respuesta de la plataforma','Pedidos, cancelaciones y ventas por otros canales'];
const moneyLabels=['Ventas previstas para el período (BRL)','Ventas en el canal afectado (BRL)','Ventas recuperadas por otros canales (BRL)','Margen de contribución (%)','Saldo retenido, si lo conoces (BRL)'];
const fmt=x=>x.toLocaleString('es-AR',{style:'currency',currency:'BRL',currencyDisplay:'code'});
let events=[],report='',valid=false;
function init(){
 events=[];
 if(mode===1)f.innerHTML='<h2>Compara las ventas</h2><p>Elige un período comparable con los mismos días de la semana. Cuenta cada pedido una sola vez. Si no recuperaste ventas, escribe 0. Usa reales brasileños, por ejemplo 1.250,50.</p>'+input('period','Período analizado','Por ejemplo, del 1 al 7 de diciembre')+moneyLabels.map((l,i)=>input('v'+i,l,['10.000,00','4.000,00','2.000,00','30','Opcional'][i]).replace('type="text"','type="text" inputmode="decimal"')).join('')+'<p><small>El margen de contribución es el porcentaje de las ventas que queda tras descontar los costos variables, como la mercancía, las comisiones y el envío de cada pedido.</small></p><button id="demo" class="alt">Ver un ejemplo</button><hr>';
 if(mode===2)f.innerHTML='<h2>¿En qué paso te quedaste?</h2>'+select('asset','¿A qué recurso perdiste el acceso?',['Elige un recurso','Página de Facebook','Portafolio comercial de Meta','Instagram','Cuenta publicitaria'])+select('issue','¿Qué pasó?',['Elige una situación','Se fue la agencia o un empleado','Veo accesos o cargos que no reconozco','La plataforma impuso una restricción','Perdí el acceso a mi cuenta personal','Aún no lo sé'])+select('access','¿Qué puedes hacer todavía?',['No lo sé','Gestionar permisos','Publicar o consultar informes','No puedo entrar'])+select('admin','¿Conoces a otro administrador que aún tenga acceso?',['No lo sé','Sí','No'])+select('ticket','¿Ya contactaste con el equipo de soporte?',['Todavía no','Espero una respuesta','Cerraron el caso']);
 if(mode===3)f.innerHTML='<h2>¿Qué pasó?</h2><p>Usa nombres breves para identificar los archivos. Añade los hechos uno a uno, en cualquier orden. El informe los ordena por fecha.</p><div id="timeline"></div><button class="alt" id="add">+ Añadir hecho</button><hr><h2>¿Qué pruebas tienes?</h2>'+proof.map((t,i)=>select('p'+i,t,['Por revisar','Guardé el original','Solo tengo una copia','Pendiente de localizar','No corresponde'])).join('');
 if(mode===4)f.innerHTML='<h2>Revisa cada entrega</h2><p>Pide al nuevo equipo que haga las pruebas con sus propias cuentas. No compartas contraseñas.</p>'+tasks.map((t,i)=>'<fieldset><legend>'+t+'</legend>'+select('t'+i,'Estado',['Por revisar','Probado y completado','Pendiente','No corresponde'])+'<div id="more'+i+'">'+input('r'+i,'¿Quién lo revisará?','Por ejemplo, el equipo de medios')+input('d'+i,'Próxima revisión','','date')+'</div></fieldset>').join('');
 if(mode===3)addEventRow();render();
}
function addEventRow(){
 const k=events.length?events[events.length-1]+1:1;
 events.push(k);$('timeline').insertAdjacentHTML('beforeend','<fieldset id="e'+k+'"><legend>Registro '+k+'</legend>'+input('date'+k,'Fecha y hora local','','datetime-local')+input('fact'+k,'¿Qué ocurrió?','Ej. llegó el aviso de suspensión')+input('ref'+k,'¿Dónde está el documento?','Ej. carpeta 2, aviso.pdf')+'<button class="alt" data-remove="'+k+'">Eliminar registro</button></fieldset>');
}
function dateBR(s){return s?s.slice(0,10).split('-').reverse().join('/')+(s.length>10?' a las '+s.slice(11,16):''):'Fecha por definir'}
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
 if(a.slice(0,4).some(s=>!s))return result('Faltan algunos datos','Indica las ventas y el margen o prueba el ejemplo. Puedes dejar en blanco el saldo retenido.',false);
 let v=a.map(parseBR);if(!a[4])v[4]=0;
 const bad=v.findIndex(x=>!Number.isFinite(x));if(bad>=0)return result('Revisa el importe',moneyLabels[bad]+'. Escribe cero o un número positivo con un máximo de dos decimales. Ejemplo: 1.250,50.',false);
 if(v[3]>100)return result('Revisa el margen','Indica un porcentaje entre 0 y 100.',false);
 let diff=Math.round(v[0]*100)-Math.round(v[1]*100)-Math.round(v[2]*100),gap=Math.max(0,diff)/100;
 result(fmt(Math.round(gap*v[3])/100),'Contribución estimada que dejaste de percibir.\n'+(val('period')||'Período sin indicar')+'\n\nVentas previstas · '+fmt(v[0])+'\nCanal afectado · '+fmt(v[1])+'\nVentas recuperadas · '+fmt(v[2])+'\nVentas pendientes de recuperar · '+fmt(gap)+'\nMargen · '+v[3].toLocaleString('es-AR')+'%\n\n'+(diff<=0?'Las ventas alcanzan o superan la previsión. Revisa si contaste algún pedido dos veces.\n\n':'')+'Saldo retenido por separado · '+(a[4]?fmt(v[4]):'sin indicar')+'.\n\nEl cálculo supone el mismo margen en todos los canales. Compara comisiones y costos antes de usar la estimación. El resultado no determina una indemnización.');
 }
 if(mode===2){
 const a=+val('asset'),i=+val('issue'),c=+val('access'),d=+val('admin'),t=+val('ticket');
 if(!a||!i)return result('Empieza por el recurso','Selecciona el recurso y la situación. Si detectas actividad desconocida, acude de inmediato a los canales oficiales de recuperación.',false);
 const lines=[choice('asset')+' · '+choice('issue'),'Acceso actual · '+choice('access')+'. Otro administrador con acceso · '+choice('admin')+'.'];
 lines.push(['','Revisa con tu equipo el contrato, las invitaciones anteriores y lo que quedó pendiente al terminar la relación.','Protege tu correo y tu cuenta por los canales oficiales. Revisa sesiones y pagos. Avisa al equipo por un medio de confianza. No apruebes invitaciones desconocidas. Guarda las alertas sin retrasar las medidas de protección.','Guarda el aviso completo y la fecha. Consulta en el panel las opciones de revisión y los plazos.','Empieza por recuperar la cuenta personal en la aplicación oficial. No compartas códigos de verificación.','Compara el último día de acceso normal con las fechas de los avisos. Comprueba si otra persona autorizada aún puede entrar.'][i]);
 lines.push(['','Guarda la dirección de la Página y comprueba quién puede gestionar los accesos.','Localiza el nombre y el identificador del portafolio y revisa los recursos vinculados.','Anota el nombre de usuario. Revisa los avisos de cambio de correo y las cuentas comerciales vinculadas.','Compara el identificador de la cuenta con el informe de campaña y la factura.'][a]);
 if(i!==2)lines.push(c===1?'Revisa los permisos de este recurso antes de cambiar el acceso.':d===1?'Pide al otro administrador que revise tus permisos. No compartas tus credenciales.':d===2?'Reúne las invitaciones y los documentos que vinculan a la empresa con el recurso para el equipo de soporte oficial.':'Consulta con el equipo quién puede aprobar accesos todavía.');
 lines.push(['Usa la ayuda de la aplicación oficial. Si abres un caso, guarda el número.','Guarda el número de caso y añade las respuestas a la cronología.','Conserva la respuesta final y precisa qué quedó pendiente antes de pedir otra revisión.'][t]);
 result(i===2?'Primero, protege la cuenta':'Qué revisar ahora',lines.join('\n\n'));
 }
 if(mode===3){
 let rows=events.map(k=>[val('date'+k),val('fact'+k),val('ref'+k)]).filter(r=>r.some(Boolean)).sort((a,b)=>(a[0]||'z').localeCompare(b[0]||'z'));
 if(rows.some(x=>!x[1]))return result('Describe el hecho','En uno de los registros falta explicar qué ocurrió.',false);
 result(rows.length===1?'1 hecho':rows.length+' hechos',rows.map(r=>dateBR(r[0])+' · '+r[1]+'\nFuente · '+(r[2]||'por localizar')).join('\n\n')+'\n\nDOCUMENTOS\n'+proof.map((p,i)=>p+' — '+choice('p'+i)).join('\n\n'),rows.length>0||proof.some((_,i)=>+val('p'+i)));
 }
 if(mode===4){
 let done=0,open=0,lines=tasks.map((t,i)=>{let n=+val('t'+i),need=n===0||n===2;$('more'+i).hidden=!need;if(n===1)done++;if(need)open++;return t+'\n'+choice('t'+i)+(need?' · '+(val('r'+i)||'Sin asignar')+' · '+dateBR(val('d'+i)):'')});
 result(open+' por revisar',done+' de '+(open+done)+' comprobaciones aplicables completadas.\n\n'+lines.join('\n\n'));
 }
}
f.addEventListener('input',render);f.addEventListener('change',render);
f.onclick=e=>{let b=e.target;if(b.id==='demo'){if([...f.querySelectorAll('input')].some(x=>x.value)&&!confirm('¿Sustituir los datos por el ejemplo?'))return;['10000','4000','2000','30','500'].forEach((x,i)=>$('v'+i).value=x);$('period').value='Ejemplo ficticio · 7 días'}
else if(b.id==='add'){addEventRow();$('date'+events.at(-1)).focus()}
else if(b.dataset.remove){let k=+b.dataset.remove;if((val('fact'+k)||val('ref'+k)||val('date'+k))&&!confirm('¿Eliminar este registro?'))return;$('e'+k).remove();events=events.filter(x=>x!==k)}else return;render()};
$('clear').onclick=()=>{if(confirm('¿Borrar todos los datos de esta página?'))init()};
$('show').onclick=()=>{render();$('report').focus();$('report').scrollIntoView({block:'start'})};
$('print').onclick=()=>window.print();
$('save').onclick=()=>{render();if(!valid)return;const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',document.querySelector('h1').textContent+'\n'+new Date().toLocaleDateString('es-AR')+'\n\n'+report+'\n\nRumos Advocacia · Documento informativo para tu revisión.'],{type:'text/plain;charset=utf-8'}));link.download='rumos-'+location.pathname.split('/').filter(Boolean).pop()+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)};
init();
