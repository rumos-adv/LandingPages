'use strict';
const $=id=>document.getElementById(id), mode=+document.body.dataset.tool, f=$('fields'), val=id=>$(id).value.trim(), choice=id=>$(id).selectedOptions[0].text;
const input=(k,l,p='',kind='text')=>'<label>'+l+'<input id="'+k+'" type="'+kind+'" maxlength="100" autocomplete="off" placeholder="'+p+'"></label>';
const select=(k,l,a)=>'<label>'+l+'<select id="'+k+'">'+a.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></label>';
const tasks=['Facebook Page · Check who can invite people','Meta business portfolio · Find out who approves access','Instagram · Try the agreed task','Ad account · Match the ID to the bill','Pixel and catalog · Check team access','Reports and invoices · Find past records','Former team members · Confirm agreed access removals'];
const proof=['Original notice and full message','Listing or page as it appeared before the incident','Records linking the business to the account','Ticket number and platform response','Orders, cancellations and sales through other channels'];
const moneyLabels=['Expected sales for the period (BRL)','Sales on the affected channel (BRL)','Sales recovered elsewhere (BRL)','Contribution margin (%)','Funds on hold, if known (BRL)'];
const fmt=x=>x.toLocaleString('en-US',{style:'currency',currency:'BRL',currencyDisplay:'code'});
let events=[],report='',valid=false;
function init(){
 events=[];
 if(mode===1)f.innerHTML='<h2>Compare sales</h2><p>Choose a similar period with the same days of the week. Count each order once. Enter 0 if you recovered no sales. Use Brazilian reais, for example 1,250.50.</p>'+input('period','Period under review','For example, December 1–7')+moneyLabels.map((l,i)=>input('v'+i,l,['10,000.00','4,000.00','2,000.00','30','Optional'][i]).replace('type="text"','type="text" inputmode="decimal"')).join('')+'<p><small>Your contribution margin is the share of sales left after variable costs such as merchandise, commissions and shipping per order.</small></p><button id="demo" class="alt">Try an example</button><hr>';
 if(mode===2)f.innerHTML='<h2>Where did you get stuck?</h2>'+select('asset','Which asset is affected?',['Choose an asset','Facebook Page','Meta business portfolio','Instagram','Ad account'])+select('issue','What happened?',['Choose a situation','The agency or employee left','I see unfamiliar logins or charges','The platform restricted access','I lost access to my personal account','I’m still figuring it out'])+select('access','What can you still do?',['I’m not sure','Manage permissions','Post or view reports','I can’t sign in'])+select('admin','Do you know another admin who still has access?',['I’m not sure','Yes','No'])+select('ticket','Have you contacted support?',['Not yet','I’m waiting for a reply','The ticket was closed']);
 if(mode===3)f.innerHTML='<h2>What happened?</h2><p>Give each file a short label. Add events one at a time, in any order. The report sorts them by date.</p><div id="timeline"></div><button class="alt" id="add">+ Add event</button><hr><h2>What evidence do you have?</h2>'+proof.map((t,i)=>select('p'+i,t,['To check','I saved the original','I only have a copy','Still looking for it','Not applicable'])).join('');
 if(mode===4)f.innerHTML='<h2>Check each handover item</h2><p>Ask the incoming team to use their own accounts for the checks. Keep passwords private.</p>'+tasks.map((t,i)=>'<fieldset><legend>'+t+'</legend>'+select('t'+i,'Status',['To check','Tested and complete','Pending','Not applicable'])+'<div id="more'+i+'">'+input('r'+i,'Who will check?','For example, the media team')+input('d'+i,'Next check','','date')+'</div></fieldset>').join('');
 if(mode===3)addEventRow();render();
}
function addEventRow(){
 const k=events.length?events[events.length-1]+1:1;
 events.push(k);$('timeline').insertAdjacentHTML('beforeend','<fieldset id="e'+k+'"><legend>Entry '+k+'</legend>'+input('date'+k,'Local date and time','','datetime-local')+input('fact'+k,'What happened?','For example, the suspension notice arrived')+input('ref'+k,'Where is the document?','For example, folder 2, notice.pdf')+'<button class="alt" data-remove="'+k+'">Remove entry</button></fieldset>');
}
function dateBR(s){return s?s.slice(0,10)+(s.length>10?' at '+s.slice(11,16):''):'Date pending'}
function parseBR(s){
 if(!/^(?:\d{1,12}|\d{1,3}(?:,\d{3}){1,3})(?:\.\d{1,2})?$/.test(s))return NaN;
 return Number(s.replaceAll(',',''));
}

function result(title,body,ok=true){
 valid=ok;report=title+'\n\n'+body;
 let b=document.createElement('strong'),p=document.createElement('pre');b.className='big';b.textContent=title;p.textContent=body;$('out').replaceChildren(b,p);
 $('save').disabled=$('print').disabled=!valid;
}
function render(){
 if(mode===1){
 let a=moneyLabels.map((_,i)=>val('v'+i));
 if(a.slice(0,4).some(s=>!s))return result('A few figures are missing','Enter sales and margin or try the example. You can leave funds on hold blank.',false);
 let v=a.map(parseBR);if(!a[4])v[4]=0;
 const bad=v.findIndex(x=>!Number.isFinite(x));if(bad>=0)return result('Check this amount',moneyLabels[bad]+'. Enter zero or a positive number with up to two decimal places. Example: 1,250.50.',false);
 if(v[3]>100)return result('Check the margin','Enter a percentage between 0 and 100.',false);
 let diff=Math.round(v[0]*100)-Math.round(v[1]*100)-Math.round(v[2]*100),gap=Math.max(0,diff)/100;
 result(fmt(Math.round(gap*v[3])/100),'Estimated lost contribution.\n'+(val('period')||'Period unspecified')+'\n\nExpected sales · '+fmt(v[0])+'\nAffected channel · '+fmt(v[1])+'\nRecovered sales · '+fmt(v[2])+'\nSales shortfall · '+fmt(gap)+'\nMargin · '+v[3].toLocaleString('en-US')+'%\n\n'+(diff<=0?'Sales meet or exceed your estimate. Check for duplicate orders.\n\n':'')+'Funds on hold, shown separately · '+(a[4]?fmt(v[4]):'unspecified')+'.\n\nThis estimate assumes the same margin across channels. Compare fees and costs before relying on it. It does not establish a claim for damages.');
 }
 if(mode===2){
 const a=+val('asset'),i=+val('issue'),c=+val('access'),d=+val('admin'),t=+val('ticket');
 if(!a||!i)return result('Start with the asset','Select an asset and a situation. If you spot unfamiliar activity, use the official recovery channels right away.',false);
 const lines=[choice('asset')+' · '+choice('issue'),'Current access · '+choice('access')+'. Another admin with access · '+choice('admin')+'.'];
 lines.push(['','Review the contract, past invitations and outstanding handover tasks with your team.','Secure your email and account through official channels. Check active sessions and payments. Alert your team through a trusted channel. Decline unfamiliar invitations and save alerts without delaying protective steps.','Save the full notice and its date. Look in your dashboard for review options and deadlines.','Start by recovering your personal account in the official app. Keep verification codes private.','Compare the last day you had normal access with the dates of platform alerts. Check whether another authorized user can sign in.'][i]);
 lines.push(['','Save the Page URL and check who can manage access.','Find the portfolio name, ID and linked assets.','Record the username. Check email change alerts and linked business accounts.','Match the account ID to the campaign report and invoice.'][a]);
 if(i!==2)lines.push(c===1?'Check the permissions for this specific asset before changing access.':d===1?'Ask the other admin to check your permissions. Keep sign-in details private.':d===2?'Gather past invitations and records linking the business to the asset for the official support team.':'Check with your team who can still approve access.');
 lines.push(['Use the help section in the official app. Keep the ticket number if you open a case.','Keep the ticket number and add replies to your timeline.','Save the final reply and identify what remains unresolved before requesting another review.'][t]);
 result(i===2?'Secure the account first':'What to check next',lines.join('\n\n'));
 }
 if(mode===3){
 let rows=events.map(k=>[val('date'+k),val('fact'+k),val('ref'+k)]).filter(r=>r.some(Boolean)).sort((a,b)=>(a[0]||'z').localeCompare(b[0]||'z'));
 if(rows.some(x=>!x[1]))return result('Describe the event','One entry is missing a description. Add what happened.',false);
 result(rows.length===1?'1 event':rows.length+' events',rows.map(r=>dateBR(r[0])+' · '+r[1]+'\nSource · '+(r[2]||'to locate')).join('\n\n')+'\n\nDOCUMENTS\n'+proof.map((p,i)=>p+' — '+choice('p'+i)).join('\n\n'),rows.length>0||proof.some((_,i)=>+val('p'+i)));
 }
 if(mode===4){
 let done=0,open=0,lines=tasks.map((t,i)=>{let n=+val('t'+i),need=n===0||n===2;$('more'+i).hidden=!need;if(n===1)done++;if(need)open++;return t+'\n'+choice('t'+i)+(need?' · '+(val('r'+i)||'Unassigned')+' · '+dateBR(val('d'+i)):'')});
 result(open+' to check',done+' of '+(open+done)+' applicable checks completed.\n\n'+lines.join('\n\n'));
 }
}
f.addEventListener('input',render);f.addEventListener('change',render);
f.onclick=e=>{let b=e.target;if(b.id==='demo'){if([...f.querySelectorAll('input')].some(x=>x.value)&&!confirm('Replace your figures with the example?'))return;['10000','4000','2000','30','500'].forEach((x,i)=>$('v'+i).value=x);$('period').value='Illustrative example · 7 days'}
else if(b.id==='add'){addEventRow();$('date'+events.at(-1)).focus()}
else if(b.dataset.remove){let k=+b.dataset.remove;if((val('fact'+k)||val('ref'+k)||val('date'+k))&&!confirm('Remove this entry?'))return;$('e'+k).remove();events=events.filter(x=>x!==k)}else return;render()};
$('clear').onclick=()=>{if(confirm('Clear everything on this page?'))init()};
$('show').onclick=()=>{render();$('report').focus();$('report').scrollIntoView({block:'start'})};
$('print').onclick=()=>window.print();
$('save').onclick=()=>{render();if(!valid)return;const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',document.querySelector('h1').textContent+'\n'+new Date().toLocaleDateString('en-GB',{month:'short',day:'numeric',year:'numeric'})+'\n\n'+report+'\n\nRumos Advocacia · For your records. General information only.'],{type:'text/plain;charset=utf-8'}));link.download='rumos-'+location.pathname.split('/').filter(Boolean).pop()+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)};
init();
