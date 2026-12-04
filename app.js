(function(){
'use strict';
var D=window.NHTData, KEY='nht-home-v1';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function num(v,d){var n=typeof v==='number'?v:parseFloat(String(v).replace(/,/g,''));return isFinite(n)?n:(d==null?0:d)}
function r2(n){return Math.round(n*100)/100}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function pad(n){return (n<10?'0':'')+n}
function ds(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function nice(d){return DAYS[d.getDay()]+', '+MONTHS[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()}

/* ---------- state ---------- */
var DEF=function(){return {
 v:1,
 set:{cur:'JMD',rate:159.12,n1:'Phillip',n2:'Furna',age1:58,age2:0,inc1:0,inc2:0},
 ln:{type:'open',apps:2,price:17000000,loan:null,dep:null,term:null,rate:null,sc:null,addsc:true},
 af:{pct:30,debt:0},
 co:{att:2.5,gct:15,val:0.25,sur:120000,reg:0.25,stamp:2500,agr:0.2,sund:25000,crtd:0},
 sv:{cur:'USD',weekly:null,bal:null,target:null,goalDate:'',ret:null},
 el:{},rm:{},dc:{},notes:[],contacts:[],homes:[]
}};
var S=load();
function load(){var s=DEF();try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);merge(s,o)}}catch(e){}return s}
function merge(s,o){ /* only known keys, correct types */
 if(!o||typeof o!=='object')return;
 ['set','ln','af','co','sv'].forEach(function(g){var src=o[g];if(!src||typeof src!=='object')return;Object.keys(s[g]).forEach(function(k){if(src[k]===undefined)return;var d=s[g][k],v=src[k];
  if(v===null){if(d===null)s[g][k]=null;else if(g==='ln'||g==='sv')s[g][k]=null;return}
  if(typeof d==='number'||d===null){var n=num(v,NaN);if(isFinite(n))s[g][k]=Math.max(0,n)}
  else if(typeof d==='boolean')s[g][k]=!!v;
  else s[g][k]=String(v).slice(0,40)})});
 if(s.set.cur!=='USD')s.set.cur='JMD'; if(s.sv.cur!=='JMD')s.sv.cur='USD';
 if(!D.LIMITS[s.ln.type])s.ln.type='open'; s.ln.apps=Math.min(3,Math.max(1,Math.round(s.ln.apps)||1)); if(!(s.set.rate>0))s.set.rate=159.12;
 ['el','rm','dc'].forEach(function(g){var src=o[g];if(!src||typeof src!=='object')return;Object.keys(src).slice(0,400).forEach(function(k){var v=src[k];if(g==='el'){if(v==='y'||v==='n'||v==='u')s.el[String(k).slice(0,30)]=v}else if(v===true)s[g][String(k).slice(0,40)]=true})});
 var L={notes:{t:120,x:2000},contacts:{n:80,r:80,p:40,e:80,x:500},homes:{t:100,u:300,pr:0,x:500,parish:30}};
 Object.keys(L).forEach(function(g){if(!Array.isArray(o[g]))return;s[g]=o[g].slice(0,300).filter(function(it){return it&&typeof it==='object'}).map(function(it){var r={id:String(it.id||uid()).slice(0,20)};Object.keys(L[g]).forEach(function(f){r[f]=L[g][f]===0?num(it[f],0):String(it[f]==null?'':it[f]).slice(0,L[g][f])});return r})});
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* ---------- money ---------- */
function cur(){return S.set.cur}
function J(n){return 'J$'+Math.round(n).toLocaleString('en-US')}
function U(n){return 'US$'+(Math.abs(n)>=1000?Math.round(n).toLocaleString('en-US'):r2(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}))}
function toU(j){return j/S.set.rate}
function M(j){return cur()==='USD'?U(toU(j)):J(j)}
function M2(j){var a=cur()==='USD'?J(j):U(toU(j));return M(j)+'<span class="sec">'+(cur()==='USD'?'':'about ')+a+'</span>'}
function mi(id,label,jmd,hint){var v=(jmd==null||jmd==='')?'':(cur()==='USD'?r2(jmd/S.set.rate):r2(jmd));return '<label for="'+id+'">'+label+' <span class="u">('+(cur()==='USD'?'US$':'J$')+')</span></label><input id="'+id+'" class="bind" inputmode="decimal" value="'+v+'">'+(hint?'<div class="tiny">'+hint+'</div>':'')}
function gm(id){var el=$('#'+id);if(!el||el.value.trim()==='')return null;var n=parseFloat(el.value.replace(/,/g,''));if(!isFinite(n)||n<0)return null;return cur()==='USD'?n*S.set.rate:n}
function gn(id){var el=$('#'+id);if(!el||el.value.trim()==='')return null;var n=parseFloat(el.value.replace(/,/g,''));return isFinite(n)&&n>=0?n:null}
function ni(id,label,v,hint,step){return '<label for="'+id+'">'+label+'</label><input id="'+id+'" class="bind" inputmode="decimal" value="'+(v==null?'':v)+'">'+(hint?'<div class="tiny">'+hint+'</div>':'')}
function srcs(ids){if(!ids||!ids.length)return '';return '<span class="src">Source'+(ids.length>1?'s':'')+': '+ids.map(function(i){var s=D.SOURCES[i];if(!s)return '';return '<a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.t.split(' (')[0])+'</a>('+esc(s.d)+')'}).join(' ')+'</span>'}

/* ---------- Master Plan (read-only) ---------- */
var MPSTEPS=['nht-read','nht-overseas','nht-me','nht-wife','nht-joint','nht-docs','nht-prequal','nht-costs','nht-save','nht-debts','nht-area','nht-lawyer','nht-apply'];
var MP_URL='https://phillipalvaranga-arch.github.io/master-plan/';
function mp(){
 try{var raw=localStorage.getItem('mp-state');if(!raw)return null;var o=JSON.parse(raw);if(!o||typeof o!=='object')return null;
  var st=o.settings||{};var dep=0;(o.deposits||[]).forEach(function(d){dep+=num(d&&d.amount)});
  var c=st.cur==='J$'?'JMD':'USD';
  var paid={};(o.payments||[]).forEach(function(p){if(p)paid[p.debtId]=(paid[p.debtId]||0)+num(p.amount)});
  var monthly=0,owed=0,n=0;(o.debts||[]).forEach(function(d){if(!d)return;var left=Math.max(0,num(d.balance)-(paid[d.id]||0));if(left>0){monthly+=num(d.payment);owed+=left;n++}});
  var ch=o.checks||{};var done=MPSTEPS.filter(function(i){return ch[i]&&ch[i].v}).length;
  return {cur:c,weekly:st.weeklyGoal==null?50:num(st.weeklyGoal,50),bal:num(st.jmmbStart)+dep,house:num(st.houseGoal),closing:num(st.closingGoal),year:st.targetYear||'',area:st.area||'',ret:num(st.returnPct),monthlyDebt:monthly,owed:owed,debts:n,done:done,deposits:(o.deposits||[]).length}
 }catch(e){return null}
}
function mpJ(v,c){return c==='JMD'?v:v*S.set.rate} /* convert Master Plan amount to JMD */

/* ---------- NHT math ---------- */
function bandOf(w){for(var i=0;i<D.BANDS.length;i++){if(w<=D.BANDS[i].max)return D.BANDS[i]}return D.BANDS[3]}
function avgInc(){var a=[S.set.inc1,S.set.inc2].filter(function(x){return x>0});return a.length?a.reduce(function(s,x){return s+x},0)/a.length:0}
function rateAuto(){var a=avgInc();return a>0?bandOf(a).rate:null}
function scAuto(){var a=avgInc();if(!(a>0))return null;return a<=30000.99?0:(a<=42000.99?2:5)}
function oldest(){return Math.max(S.set.age1||0,S.set.age2||0)}
function termAuto(){var a=oldest();return a>0?Math.max(1,Math.min(40,70-a)):40}
function pmt(P,rate,yrs){var n=yrs*12;if(!(n>0)||!(P>0))return 0;if(!(rate>0))return P/n;var r=rate/1200;return P*r/(1-Math.pow(1+r,-n))}
function pvf(p,rate,yrs){var n=yrs*12;if(!(rate>0))return p*n;var r=rate/1200;return p*(1-Math.pow(1+r,-n))/r}
function limitFor(type,apps,price){var T=D.LIMITS[type];var l=T.lim[Math.min(2,apps-1)];if(type==='open'&&apps===1&&price>0&&price<=T.special.price)l=Math.max(l,T.special.single);return l}
function afford(){
 var a=avgInc();var rate=S.ln.rate!=null?S.ln.rate:(rateAuto()!=null?rateAuto():5);var term=S.ln.term||termAuto();
 var sc=S.ln.sc!=null?S.ln.sc:(scAuto()!=null?scAuto():5);if(S.ln.addsc===false)sc=0;
 var monthly=a*52/12;var maxPay=monthly*S.af.pct/100-S.af.debt;if(maxPay<0)maxPay=0;
 var borrowed=pvf(maxPay,rate,term);var base=borrowed/(1+sc/100);
 return {inc:a,monthly:monthly,maxPay:maxPay,borrowed:borrowed,base:base,rate:rate,term:term,sc:sc,has:a>0}
}
function plan(){
 var L=S.ln,T=D.LIMITS[L.type],price=L.price||0;var limit=limitFor(L.type,L.apps,price);
 var dep=L.dep!=null?L.dep:(100-T.fin);var fin=Math.max(0,Math.min(100,100-dep));
 var A=afford();var cap=price*fin/100;var autoLoan=Math.min(cap,limit);var bind='the lending limit';
 if(cap<limit)bind='the '+fin+'% financing cap';
 if(A.has&&A.base<autoLoan){autoLoan=A.base;bind='your income (affordability)'}
 var loan=L.loan!=null?L.loan:autoLoan;if(L.loan!=null)bind='the amount you typed';
 var rate=L.rate!=null?L.rate:(rateAuto()!=null?rateAuto():5);var rateAssumed=L.rate==null&&rateAuto()==null;
 var term=L.term||termAuto();
 var sc=L.sc!=null?L.sc:(scAuto()!=null?scAuto():5);var scAssumed=L.sc==null&&scAuto()==null;
 var scAmt=L.addsc!==false?loan*sc/100:0;var borrowed=loan+scAmt;var pay=pmt(borrowed,rate,term);
 return {price:price,limit:limit,fin:fin,dep:dep,loan:loan,bind:bind,rate:rate,rateAssumed:rateAssumed,term:term,sc:sc,scAssumed:scAssumed,scAmt:scAmt,borrowed:borrowed,pay:pay,total:pay*term*12,interest:pay*term*12-borrowed,gap:Math.max(0,price-loan),afford:A}
}
function costs(){
 var P=plan(),C=S.co,price=P.price;var g=1+C.gct/100;
 var minDep=price*5/100; var deposit=Math.max(P.gap,0);
 var items=[
  {k:'Attorney fee ('+C.att+'% + '+C.gct+'% GCT)',v:price*C.att/100*g},
  {k:'Valuation report ('+C.val+'% + GCT)',v:price*C.val/100*g},
  {k:'Land surveyor ID report (estimate)',v:C.sur},
  {k:'Registration fee, your half ('+C.reg+'%)',v:price*C.reg/100},
  {k:'Stamp duty, your half',v:C.stamp},
  {k:'Sale agreement share ('+C.agr+'% + GCT)',v:price*C.agr/100*g},
  {k:'Letters of possession and sundry costs (estimate)',v:C.sund}
 ];
 var closing=items.reduce(function(s,x){return s+x.v},0);
 return {P:P,items:items,closing:closing,deposit:deposit,minDep:minDep,upfront:deposit+closing,net:Math.max(0,deposit+closing-C.crtd)}
}
function simulate(bal,weekly,target,ret){
 var w=0,b=bal,r=ret>0?ret/100/52:0;if(b>=target)return 0;if(!(weekly>0))return null;
 while(b<target&&w<5200){b=b*(1+r)+weekly;w++}return w<5200?w:null
}
function fridayOnOrAfter(d){var x=new Date(d.getTime());while(x.getDay()!==5)x.setDate(x.getDate()+1);return x}
function addWeeks(w){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+w*7);return fridayOnOrAfter(d)}
function yrsMonths(w){var m=Math.round(w/52*12);var y=Math.floor(m/12),mm=m%12;var s=[];if(y)s.push(y+' year'+(y>1?'s':''));if(mm)s.push(mm+' month'+(mm>1?'s':''));return s.join(' ')||'under a month'}

/* ---------- shared UI pieces ---------- */
function household(){
 var s=S.set;
 return '<div class="card"><h3>About you two</h3><div class="grid g4">'+
 '<div><label for="h-n1">Your name</label><input id="h-n1" class="hh" value="'+esc(s.n1)+'"></div>'+
 '<div><label for="h-a1">Your age</label><input id="h-a1" class="hh" inputmode="numeric" value="'+(s.age1||'')+'"></div>'+
 '<div><label for="h-n2">Co-applicant</label><input id="h-n2" class="hh" value="'+esc(s.n2)+'"></div>'+
 '<div><label for="h-a2">Co-applicant age <span class="u">(optional)</span></label><input id="h-a2" class="hh" inputmode="numeric" value="'+(s.age2||'')+'"></div>'+
 '</div><div class="grid g2">'+
 '<div>'+mi('h-i1','Your weekly income (before tax)',s.inc1||'','NHT uses weekly income to set your rate. Leave blank if unsure.')+'</div>'+
 '<div>'+mi('h-i2','Co-applicant weekly income',s.inc2||'','Optional. With two applicants NHT uses the average of both incomes.')+'</div>'+
 '</div><div class="tiny">Ages and incomes stay on this device. Do not enter any ID numbers.</div></div>';
}
function bindHousehold(cb){
 $$('.hh,#h-i1,#h-i2').forEach(function(el){el.addEventListener('input',function(){
  S.set.n1=($('#h-n1').value||'').slice(0,40);S.set.n2=($('#h-n2').value||'').slice(0,40);
  S.set.age1=Math.min(110,Math.max(0,Math.round(gn('h-a1')||0)));S.set.age2=Math.min(110,Math.max(0,Math.round(gn('h-a2')||0)));
  S.set.inc1=gm('h-i1')||0;S.set.inc2=gm('h-i2')||0;save();cb()})});
}
function bindCalc(ids,fn){ids.forEach(function(id){var el=$('#'+id);if(el)el.addEventListener('input',fn);if(el&&el.tagName==='SELECT')el.addEventListener('change',fn)})}
function bar(p){return '<div class="bar"><i style="width:'+Math.max(0,Math.min(100,p))+'%"></i></div>'}
function guard(txt){return /\d{9,}/.test(String(txt).replace(/[\s-]/g,''))}

/* ---------- pages ---------- */
var pages={};

pages.home={t:'Home',html:function(){
 var P=plan(),m=mp(),C=costs();
 var tot=0,done=0;D.ROADMAP.forEach(function(p){p.steps.forEach(function(s){tot++;if(S.rm[s.id])done++})});
 var dtot=0,ddone=0;D.DOCS.forEach(function(g){g.items.forEach(function(i){if(g.who){dtot+=2;if(S.dc[i.id+'|1'])ddone++;if(S.dc[i.id+'|2'])ddone++}else{dtot++;if(S.dc[i.id])ddone++}})});
 var next=[];D.ROADMAP.forEach(function(p){p.steps.forEach(function(s){if(!S.rm[s.id]&&next.length<3)next.push(s)})});
 var h='<section class="hero"><h1>Our house in Jamaica, with the NHT</h1><p>'+esc(S.set.n1)+' and '+esc(S.set.n2||'Furna')+' ("Nadine") Alvaranga are saving $50 a week in JMMB, paying off debts and getting ready for a National Housing Trust loan. This app keeps the rules, numbers and next steps in one place.</p>'+
  '<div class="row"><a class="btn gold" href="#/elig">Am I eligible?</a><a class="btn dark" href="#/loan">Loan calculator</a><a class="btn ghost" style="color:#fff;border-color:#fff" href="#/road">Roadmap</a></div></section>';
 h+='<h2>Key facts for us</h2><div class="grid g4">'+
  '<div class="tile"><div class="k">Open Market limit, two applicants</div><div class="stat">'+M(17e6)+'</div><div class="tiny">Subject to affordability. One applicant: '+M(9e6)+'.</div></div>'+
  '<div class="tile"><div class="k">Interest rate</div><div class="stat">0% to 5%</div><div class="tiny">Set by weekly income. Top band (J$100,001+ a week): 5%.</div></div>'+
  '<div class="tile"><div class="k">Longest term at age '+(oldest()||58)+'</div><div class="stat">'+termAuto()+' years</div><div class="tiny">NHT: up to 40 years or to age 70, whichever is shorter. NHT\'s eligibility letter confirms yours.</div></div>'+
  '<div class="tile"><div class="k">Overseas contributors</div><div class="stat">104 weeks</div><div class="tiny">Pay 3% monthly; 52 weeks must be paid right before applying.</div></div></div>';
 h+='<div class="grid g2"><div class="card"><h2>Our plan in numbers</h2><div class="tiny">Example price '+M(P.price)+' (change it on the Loan page)</div>'+
  '<table><tr><td>NHT loan (estimate)</td><td class="n">'+M(P.loan)+'</td></tr><tr><td>Monthly payment (estimate)</td><td class="n">'+M(P.pay)+'</td></tr><tr><td>Deposit + closing costs (estimate)</td><td class="n">'+M(C.upfront)+'</td></tr></table>'+
  '<div class="row" style="margin-top:8px"><a class="btn sm" href="#/costs">Costs</a><a class="btn sm" href="#/afford">Affordability</a></div></div>'+
  '<div class="card"><h2>Savings and Master Plan</h2>'+(m?
   '<div class="tiny">Read from your Master Plan on this device</div><div class="stat">'+(m.cur==='USD'?U(m.bal):J(m.bal))+' saved in JMMB</div><div class="tiny">Weekly goal '+(m.cur==='USD'?U(m.weekly):J(m.weekly))+' &middot; Master Plan NHT checklist: '+m.done+' of 13 done'+(m.year?' &middot; target year '+esc(m.year):'')+'</div>'
   :'<div class="notice info">Master Plan numbers are not on this device yet. Open Master Plan once in this same browser and they will show here.</div>')+
  '<div class="row" style="margin-top:8px"><a class="btn sm" href="#/save">Savings plan</a><a class="btn sm ghost" href="'+MP_URL+'#/house" target="_blank" rel="noopener">Open Master Plan</a></div></div></div>';
 h+='<div class="grid g2"><div class="card"><h2>Roadmap progress</h2><div class="stat">'+done+' of '+tot+' steps</div>'+bar(tot?done/tot*100:0)+'<h3>Next up</h3>'+
  (next.length?next.map(function(s){return '<div class="chk"><span>&#9633;</span><span>'+esc(s.t)+'</span></div>'}).join(''):'<p>All steps checked. Wonderful.</p>')+'<a class="btn sm" href="#/road">Open roadmap</a></div>'+
  '<div class="card"><h2>Documents ready</h2><div class="stat">'+ddone+' of '+dtot+'</div>'+bar(dtot?ddone/dtot*100:0)+'<p class="tiny">One list for each of you, plus the property papers.</p><a class="btn sm" href="#/docs">Open documents</a></div></div>';
 h+='<div class="card"><h2>Go to NHT (launch only)</h2><p class="tiny">These buttons open NHT\'s own pages in a new tab. This app never asks for or stores a login, TRN, NHT number or card number.</p><div class="launch">'+
  D.LAUNCH.slice(0,8).map(function(l){return '<a class="btn '+(l.k==='primary'?'gold':'ghost')+'" href="'+esc(l.u)+'" target="_blank" rel="noopener">'+esc(l.n)+'</a>'}).join('')+'</div><p style="margin:10px 0 0"><a href="#/info">More buttons and phone numbers</a></p></div>';
 h+='<div class="notice">Rules change with every government budget. This app was researched on '+D.CHECKED+'. Each number shows its source. NHT decides your actual loan, rate and term.</div>';
 return h},init:function(){}};

pages.elig={t:'Eligible?',html:function(){
 var h='<h1>Am I eligible?</h1><p class="lead">Answer in plain English. Pick Yes, No or Not sure. No ID numbers are asked or kept.</p>';
 h+='<div class="card" id="eqs">'+D.ELIG.map(function(q){var v=S.el[q.id]||'';
  return '<div class="q"><strong>'+esc(q.q)+'</strong><div class="tiny">'+esc(q.h)+'</div>'+srcs(q.s)+'<div class="opts" data-q="'+q.id+'">'+
  [['y','Yes'],['n','No'],['u','Not sure']].map(function(o){return '<label class="'+o[0]+(v===o[0]?' on':'')+'"><input type="radio" name="q-'+q.id+'" value="'+o[0]+'"'+(v===o[0]?' checked':'')+'>'+o[1]+'</label>'}).join('')+'</div></div>'}).join('')+'</div>';
 h+='<div id="eres"></div>';
 h+='<div class="card"><h3>Facts that apply to us</h3><ul><li>You live in the US, so NHT calls you an <strong>overseas voluntary contributor</strong>: 3% of gross earnings a month, proven with a Permanent Resident Card, passport or work permit plus a pay slip, employment letter or tax return.'+srcs(['S6'])+'</li>'+
  '<li>To get a loan you need <strong>104 weeks</strong> of contributions with <strong>52 of them paid just before you apply</strong>. Someone who paid 5 years before moving abroad still needs about another year.'+srcs(['S7','S30'])+'</li>'+
  '<li>Voluntary contributors\' mortgages are done in <strong>Jamaican dollars only</strong>.'+srcs(['S7'])+'</li>'+
  '<li>At age 58 you are under the 65-year mark on NHT\'s March 2026 checklist. Age also shortens the loan term (see Loan calculator).'+srcs(['S5','S24'])+'</li>'+
  '<li>NHT says a voluntary contributor, and anyone co-applying, should request the eligibility letter <strong>at the nearest NHT office</strong> rather than online.'+srcs(['S13'])+'</li></ul></div>';
 return h},init:function(){
 function res(){
  var y=0,n=0,u=0,todo=[];D.ELIG.forEach(function(q){var v=S.el[q.id];if(v==='y')y++;else if(v==='n'){n++;todo.push(q)}else{u++;todo.push(q)}});
  var cls=n?'bad':(u?'':'info');var head=n?'Not yet - a few things to fix first':(u?'Looking good - a few things to confirm':'You meet every rule you answered Yes to');
  var h='<div class="notice '+cls+'"><strong>'+head+'</strong><br>Yes: '+y+' &middot; No: '+n+' &middot; Not sure: '+u+'. This is a guide, not a decision. Only NHT can approve you.</div>';
  if(todo.length)h+='<div class="card"><h3>What to do next</h3><ul>'+todo.map(function(q){return '<li><strong>'+esc(q.q)+'</strong><br>'+(S.el[q.id]==='n'?'<span class="pill bad">No</span> ':'<span class="pill warn">Not sure</span> ')+esc(q.fix)+'</li>'}).join('')+'</ul></div>';
  $('#eres').innerHTML=h}
 $$('#eqs .opts').forEach(function(o){$$('input',o).forEach(function(i){i.addEventListener('change',function(){S.el[o.dataset.q]=i.value;save();$$('label',o).forEach(function(l){l.classList.toggle('on',l.contains(i)&&i.checked)});res()})})});
 res()}};

pages.loan={t:'Loan',html:function(){
 var L=S.ln;
 var h='<h1>NHT loan and mortgage calculator</h1><p class="lead">Defaults come from NHT\'s published limits, rate bands and age rule. Everything is editable. Use the J$/US$ switch at the top.</p>'+household();
 h+='<div class="card"><h3>The home and the loan</h3><div class="grid g3"><div><label for="l-type">Loan type</label><select id="l-type">'+Object.keys(D.LIMITS).map(function(k){return '<option value="'+k+'"'+(L.type===k?' selected':'')+'>'+esc(D.LIMITS[k].name)+'</option>'}).join('')+'</select></div>'+
  '<div><label for="l-apps">Applicants on the loan</label><select id="l-apps"><option value="1"'+(L.apps===1?' selected':'')+'>One</option><option value="2"'+(L.apps===2?' selected':'')+'>Two (husband and wife)</option><option value="3"'+(L.apps===3?' selected':'')+'>Three (family, 2+ bedrooms)</option></select></div>'+
  '<div>'+mi('l-price','Price of the home (or cost of the work)',L.price)+'</div></div>'+
  '<details style="margin-top:10px"><summary><strong>Change the assumptions</strong> (loan amount, term, rate, service charge)</summary><div class="grid g3">'+
  '<div>'+mi('l-loan','Loan amount',L.loan,'Blank = automatic (lowest of the limit, the financing cap and what your income supports).')+'</div>'+
  '<div>'+ni('l-dep','Your deposit, % of price',L.dep,'Blank = automatic (5% on Open Market and House Lot, 0% for other loans).')+'</div>'+
  '<div>'+ni('l-term','Term in years',L.term,'Blank = automatic from your age: shorter of 40 years and the years left to age 70.')+'</div>'+
  '<div>'+ni('l-rate','Interest rate, % a year',L.rate,'Blank = automatic from your weekly income band (5% if no income is entered).')+'</div>'+
  '<div>'+ni('l-sc','NHT service charge, % of loan',L.sc,'Blank = automatic: 0% up to J$30,000 a week, 2% to J$42,000, 5% above.')+'</div>'+
  '<div><label class="chk"><input type="checkbox" id="l-addsc"'+(L.addsc!==false?' checked':'')+'> <span>Add the service charge to the loan (NHT adds it to your mortgage)</span></label></div></div></details></div>';
 h+='<div id="lres"></div>';
 h+='<div class="card"><h3>Where these defaults come from</h3><ul class="tiny" style="font-size:.9rem"><li>Limits: Open Market J$9M one, J$17M two, J$23M three; J$12M for one applicant if the unit is J$14M or less; House Lot J$5M/J$7M/J$10.5M; Build on Own Land J$11M/J$17M/J$23M; all subject to affordability.'+srcs(['S1','S17'])+'</li>'+
  '<li>Rates by weekly income: 0% to J$30,000.99; 2% to J$42,000.99; 4% to J$100,000.99; 5% above. Co-applicants use the average income.'+srcs(['S22','S2'])+'</li>'+
  '<li>Term: NHT says up to 40 years, or until age 70. NHT also says affordability depends on your age and income.'+srcs(['S2','S24','S25'])+'</li>'+
  '<li>Open Market loans finance at most 95% of the price (you pay at least 5% to the seller\'s attorney).'+srcs(['S19','S5'])+'</li>'+
  '<li>Service charge: 0% up to J$30,000 a week, 2% for J$30,001 to J$42,000, 5% above (from July 1, 2025). NHT\'s 2023 guide says it is added to the loan.'+srcs(['S19','S20','S23'])+'</li>'+
  '<li>NHT payments also include life and peril insurance, which this calculator does not add.'+srcs(['S10'])+'</li>'+
  '<li>Exchange rate: J$'+S.set.rate+' per US$1 (Settings).'+srcs(['S28'])+'</li></ul></div>';
 return h},init:function(){
 function upd(){
  var L=S.ln;L.type=$('#l-type').value;L.apps=+$('#l-apps').value;L.price=gm('l-price')||0;L.loan=gm('l-loan');L.dep=gn('l-dep');if(L.dep!=null)L.dep=Math.min(100,L.dep);L.term=gn('l-term');if(L.term!=null){L.term=Math.min(40,Math.max(1,L.term));if(L.term===0)L.term=null}
  L.rate=gn('l-rate');L.sc=gn('l-sc');L.addsc=$('#l-addsc').checked;save();show()}
 function show(){
  var P=plan(),T=D.LIMITS[S.ln.type],a=oldest();var A=P.afford;
  var h='<div class="card"><h3>Your estimate</h3><div class="grid g4">'+
   '<div class="tile"><div class="k">NHT loan</div><div class="stat">'+M(P.loan)+'</div><div class="tiny">Held down by '+esc(P.bind)+'.</div></div>'+
   '<div class="tile"><div class="k">Monthly payment</div><div class="stat">'+M(P.pay)+'</div><div class="tiny">'+P.term+' years at '+P.rate+'%</div></div>'+
   '<div class="tile"><div class="k">Total interest</div><div class="stat">'+M(Math.max(0,P.interest))+'</div><div class="tiny">Total repaid '+M(P.total)+'</div></div>'+
   '<div class="tile"><div class="k">You still need</div><div class="stat">'+M(P.gap)+'</div><div class="tiny">Price minus the NHT loan, before closing costs.</div></div></div>';
  h+='<table style="margin-top:10px"><tr><td>Limit for this loan type and applicants</td><td class="n">'+M(P.limit)+'</td></tr>'+
   '<tr><td>Financing cap ('+P.fin+'% of price)</td><td class="n">'+M(P.price*P.fin/100)+'</td></tr>'+
   (A.has?'<tr><td>What your income supports (affordability estimate)</td><td class="n">'+M(A.base)+'</td></tr>':'')+
   '<tr><td>Service charge '+P.sc+'%'+(S.ln.addsc!==false?' (added to loan)':' (not added)')+'</td><td class="n">'+M(P.scAmt)+'</td></tr>'+
   '<tr><td>Total borrowed from NHT</td><td class="n">'+M(P.borrowed)+'</td></tr></table>';
  if(P.rateAssumed)h+='<div class="notice">No income entered, so I used the top band (5%). Enter weekly income above to pick your real band.</div>';
  if(a>0)h+='<div class="notice info"><strong>Term for age '+a+':</strong> 70 minus '+a+' leaves '+(70-a)+' years, so the automatic term is '+termAuto()+' years (NHT\'s maximum is 40). A shorter term means a bigger monthly payment. NHT\'s eligibility letter shows the term NHT will actually give you.'+srcs(['S24','S25','S34'])+'</div>';
  if(P.price&&P.loan<P.price&&S.ln.type==='open')h+='<div class="notice">NHT will not add money for the deposit when the price is above your total loan limit. The '+M(P.gap)+' difference must come from savings or another lender (EFMP bank).'+srcs(['S5','S14'])+'</div>';
  var terms=[10,12,15,20,25,30,35,40].filter(function(t){return t!==P.term});terms.push(P.term);terms.sort(function(x,y){return x-y});
  h+='<h3>Payment by term (same loan, same rate)</h3><div class="tw"><table><tr><th>Term</th><th class="n">Monthly payment</th><th class="n">Total interest</th><th>For our ages</th></tr>'+terms.map(function(t){var pm=pmt(P.borrowed,P.rate,t);var ok=!a||t<=Math.min(40,70-a);return '<tr class="'+(t===P.term?'hl':(ok?'':'dim'))+'"><td>'+t+' years'+(t===P.term?' (used)':'')+'</td><td class="n">'+M(pm)+'</td><td class="n">'+M(Math.max(0,pm*t*12-P.borrowed))+'</td><td>'+(ok?'allowed':'past age 70')+'</td></tr>'}).join('')+'</table></div></div>';
  $('#lres').innerHTML=h}
 bindCalc(['l-type','l-apps','l-price','l-loan','l-dep','l-term','l-rate','l-sc','l-addsc'],upd);
 bindHousehold(show);show()}};

pages.afford={t:'Afford',html:function(){
 var h='<h1>What can we afford?</h1><p class="lead">From income to the largest monthly payment, and then to the largest loan. NHT does not publish a payment-to-income ratio, so the percentage below is <strong>my planning assumption, not an NHT rule</strong>. NHT\'s eligibility letter is the real answer.</p>'+household();
 h+='<div class="card"><h3>Payment room</h3><div class="grid g3"><div>'+ni('a-pct','Share of income for the mortgage, %',S.af.pct,'Planning assumption. Raise or lower it.')+'</div>'+
  '<div>'+mi('a-debt','Other debt payments each month',S.af.debt||'','Car, cards and other loans you pay monthly.')+'</div>'+
  '<div><label>Master Plan debts</label><div id="a-mp"></div></div></div></div><div id="ares"></div>';
 h+='<div class="notice info">Interest rate, term, service charge and limit come from the Loan page. NHT\'s published affordability test depends on your age and income; the numbers here are estimates only.'+srcs(['S2'])+'</div>';
 return h},init:function(){
 var m=mp();var mm=$('#a-mp');
 if(m&&m.debts>0){mm.innerHTML='<div class="tiny">Master Plan lists '+m.debts+' open debt'+(m.debts>1?'s':'')+' with monthly payments of '+(m.cur==='USD'?U(m.monthlyDebt):J(m.monthlyDebt))+'.</div><button class="btn sm" type="button" id="a-use">Use this amount</button>';
  $('#a-use').addEventListener('click',function(){var v=mpJ(m.monthlyDebt,m.cur);S.af.debt=v;save();$('#a-debt').value=cur()==='USD'?r2(v/S.set.rate):r2(v);show()})}
 else mm.innerHTML='<div class="tiny">'+(m?'Master Plan shows no open debts.':'Master Plan data not found on this device yet.')+'</div>';
 function upd(){S.af.pct=Math.min(100,gn('a-pct')||0);S.af.debt=gm('a-debt')||0;save();show()}
 function show(){
  var A=afford(),P=plan(),T=D.LIMITS[S.ln.type],lim=P.limit;
  if(!A.has){$('#ares').innerHTML='<div class="notice">Enter a weekly income above to see results.</div>';return}
  var loan=Math.min(A.base,lim);var price=loan/(P.fin/100||1);
  var needPay=pmt(lim*(1+A.sc/100),A.rate,A.term);var needInc=(needPay+S.af.debt)/(S.af.pct/100||1)*12/52;
  var h='<div class="card"><h3>Result</h3><div class="grid g4">'+
   '<div class="tile"><div class="k">Average weekly income</div><div class="stat">'+M(A.inc)+'</div><div class="tiny">Band: '+esc(bandOf(A.inc).label)+' ('+bandOf(A.inc).rate+'%)</div></div>'+
   '<div class="tile"><div class="k">Monthly income</div><div class="stat">'+M(A.monthly)+'</div></div>'+
   '<div class="tile"><div class="k">Largest monthly payment</div><div class="stat">'+M(A.maxPay)+'</div><div class="tiny">'+S.af.pct+'% of income minus other debts</div></div>'+
   '<div class="tile"><div class="k">Largest NHT loan</div><div class="stat">'+M(loan)+'</div><div class="tiny">'+(A.base>lim?'Capped by the NHT limit '+M(lim):'Limited by income')+'</div></div></div>'+
   '<table style="margin-top:10px"><tr><td>Rate and term used</td><td class="n">'+A.rate+'% for '+A.term+' years</td></tr>'+
   '<tr><td>Service charge '+A.sc+'% is part of the loan, so the base loan is</td><td class="n">'+M(A.base)+'</td></tr>'+
   '<tr><td>Home price this could buy (loan / '+P.fin+'% financing)</td><td class="n">'+M(price)+'</td></tr>'+
   '<tr class="hl"><td>Income needed to borrow the full limit ('+M(lim)+')</td><td class="n">'+M(needInc)+' a week</td></tr></table>'+
   (A.maxPay<=0?'<div class="notice bad">At these numbers other debts use up the whole payment room. Paying down debts is the fastest way to qualify for more.</div>':'')+'</div>';
  $('#ares').innerHTML=h}
 bindCalc(['a-pct','a-debt'],upd);bindHousehold(show);show()}};

pages.costs={t:'Costs',html:function(){
 var C=S.co;
 var h='<h1>Deposit and closing cost estimator</h1><p class="lead">What you pay up front, apart from the NHT loan. The fee rates are typical figures from a 2026 Jamaican property guide, not quotes, so edit them with your attorney\'s estimate.</p>';
 h+='<div class="card"><div class="grid g3"><div>'+mi('c-price','Price of the home',S.ln.price,'Same price as the Loan page.')+'</div><div>'+ni('c-dep','Your deposit, % of price',S.ln.dep,'Blank = automatic (5% minimum on Open Market).')+'</div><div>'+mi('c-crtd','Refund money used toward deposit',C.crtd||'','Contributions not yet due for refund (CRTD). Ask NHT if you qualify.')+'</div></div>'+
  '<details style="margin-top:10px"><summary><strong>Edit the fee assumptions</strong></summary><div class="grid g3">'+
  '<div>'+ni('c-att','Attorney fee, % of price',C.att,'Guide: usually 2% to 3%.')+'</div><div>'+ni('c-gct','GCT on fees, %',C.gct,'Standard rate 15%.')+'</div><div>'+ni('c-val','Valuation, % of price',C.val,'Guide: about 0.25% to 0.30%.')+'</div>'+
  '<div>'+mi('c-sur','Land surveyor ID report',C.sur,'Guide range: J$80,000 to J$150,000.')+'</div><div>'+ni('c-reg','Registration, your half, %',C.reg,'0.5% total, split.')+'</div><div>'+mi('c-stamp','Stamp duty, your half',C.stamp,'J$5,000 flat, split.')+'</div>'+
  '<div>'+ni('c-agr','Sale agreement share, % of price',C.agr,'Half of about 0.4%, plus GCT.')+'</div><div>'+mi('c-sund','Letters of possession and sundries',C.sund,'Rough estimate.')+'</div></div></details></div><div id="cres"></div>';
 h+='<div class="card"><h3>Good to know</h3><ul style="font-size:.92rem"><li>Transfer tax (2%) is paid by the seller in Jamaica.'+srcs(['S27','S26'])+'</li><li>You pay at least 5% of the price to the seller\'s attorney as the deposit on an Open Market purchase.'+srcs(['S5'])+'</li><li>NHT\'s service charge is added to the mortgage instead of paid up front, so it shows on the Loan page, not here.'+srcs(['S23','S20'])+'</li><li>Not included: moving, furniture, repairs, flights, power of attorney costs, and yearly property tax and insurance.'+srcs(['S26'])+'</li><li>Planning range for a financed purchase from the same guide: roughly 7% to 10% of the price all-in. Compare it with the total below.'+srcs(['S26'])+'</li></ul></div>';
 return h},init:function(){
 function upd(){S.ln.price=gm('c-price')||0;S.ln.dep=gn('c-dep');if(S.ln.dep!=null)S.ln.dep=Math.min(100,S.ln.dep);var C=S.co;C.crtd=gm('c-crtd')||0;C.att=gn('c-att')||0;C.gct=gn('c-gct')||0;C.val=gn('c-val')||0;C.sur=gm('c-sur')||0;C.reg=gn('c-reg')||0;C.stamp=gm('c-stamp')||0;C.agr=gn('c-agr')||0;C.sund=gm('c-sund')||0;save();show()}
 function show(){
  var X=costs(),P=X.P;
  var h='<div class="card"><h3>Money needed before keys</h3><div class="grid g3"><div class="tile"><div class="k">Deposit / own money</div><div class="stat">'+M2(X.deposit)+'</div><div class="tiny">Price minus NHT loan. Minimum 5% = '+M(X.minDep)+'.</div></div>'+
   '<div class="tile"><div class="k">Closing costs</div><div class="stat">'+M2(X.closing)+'</div><div class="tiny">'+(P.price?r2(X.closing/P.price*100):0)+'% of the price</div></div>'+
   '<div class="tile"><div class="k">Savings target</div><div class="stat">'+M2(X.net)+'</div><div class="tiny">Deposit + closing'+(S.co.crtd?' minus refund money':'')+'</div></div></div>'+
   '<div class="tw"><table style="margin-top:10px"><tr><th>Item</th><th class="n">Amount</th></tr><tr><td>Deposit / own money (price minus NHT loan of '+M(P.loan)+')</td><td class="n">'+M(X.deposit)+'</td></tr>'+
   X.items.map(function(i){return '<tr><td>'+esc(i.k)+'</td><td class="n">'+M(i.v)+'</td></tr>'}).join('')+
   (S.co.crtd?'<tr><td>Less: refund money toward deposit (CRTD)</td><td class="n">-'+M(S.co.crtd)+'</td></tr>':'')+
   '<tr class="hl"><td>Total to save up front</td><td class="n">'+M(X.net)+'</td></tr></table></div>'+
   '<p><a class="btn sm" href="#/save">Plan the savings for this</a></p></div>';
  $('#cres').innerHTML=h}
 bindCalc(['c-price','c-dep','c-crtd','c-att','c-gct','c-val','c-sur','c-reg','c-stamp','c-agr','c-sund'],upd);show()}};

pages.save={t:'Savings',html:function(){
 var m=mp();var V=S.sv;
 var h='<h1>Savings plan: $50 a week for the deposit</h1><p class="lead">Shows when your JMMB savings reach the deposit and closing costs. Deposit days land on Friday, before Sabbath.</p>';
 h+='<div class="card"><h3>Master Plan on this device</h3>'+(m?'<div class="grid g4"><div class="tile"><div class="k">JMMB saved</div><div class="stat">'+(m.cur==='USD'?U(m.bal):J(m.bal))+'</div></div><div class="tile"><div class="k">Weekly goal</div><div class="stat">'+(m.cur==='USD'?U(m.weekly):J(m.weekly))+'</div></div><div class="tile"><div class="k">House goal</div><div class="stat">'+(m.house?(m.cur==='USD'?U(m.house):J(m.house)):'not set')+'</div></div><div class="tile"><div class="k">Closing goal</div><div class="stat">'+(m.closing?(m.cur==='USD'?U(m.closing):J(m.closing)):'not set')+'</div></div></div><div class="tiny" style="margin-top:6px">Read-only. Master Plan stays the place where you record deposits. '+m.deposits+' deposit'+(m.deposits===1?'':'s')+' logged'+(m.year?', target year '+esc(m.year):'')+(m.area?', area '+esc(m.area):'')+'.</div><div class="row" style="margin-top:8px"><button class="btn sm" id="s-use" type="button">Use these numbers below</button><a class="btn sm ghost" href="'+MP_URL+'#/jmmb" target="_blank" rel="noopener">Open JMMB tracker</a><a class="btn sm ghost" href="'+MP_URL+'#/house" target="_blank" rel="noopener">Open house goal</a></div>':
  '<div class="notice info">I could not find Master Plan data in this browser. It shares storage with this app only when both are opened in the same browser on the same device. Open <a href="'+MP_URL+'" target="_blank" rel="noopener">Master Plan</a> once, then come back. You can also type the numbers below.</div>')+'</div>';
 h+='<div class="card"><div class="grid g3"><div><label for="s-cur">Savings are in</label><select id="s-cur"><option value="USD"'+(V.cur==='USD'?' selected':'')+'>US dollars</option><option value="JMD"'+(V.cur==='JMD'?' selected':'')+'>Jamaican dollars</option></select></div>'+
  '<div><label for="s-w">Weekly deposit <span class="u" id="u1"></span></label><input id="s-w" class="bind" inputmode="decimal"></div>'+
  '<div><label for="s-b">Saved so far <span class="u" id="u2"></span></label><input id="s-b" class="bind" inputmode="decimal"></div>'+
  '<div><label for="s-t">Target <span class="u" id="u3"></span></label><input id="s-t" class="bind" inputmode="decimal"><div class="tiny">Blank = deposit plus closing costs from the Costs page.</div></div>'+
  '<div><label for="s-r">Yearly interest on savings, %</label><input id="s-r" class="bind" inputmode="decimal"><div class="tiny">Blank or 0 = none.</div></div>'+
  '<div><label for="s-d">I want to be ready by</label><input id="s-d" type="date"></div></div></div><div id="sres"></div>';
 h+='<div class="notice">Amounts in US dollars are converted at J$'+S.set.rate+' per US$1 (change it in Settings). The real rate will move before you buy.'+srcs(['S28'])+'</div>';
 return h},init:function(){
 var V=S.sv,m=mp();
 function unit(){return V.cur==='USD'?'US$':'J$'}
 function toJ(v){return V.cur==='USD'?v*S.set.rate:v}
 function frJ(j){return V.cur==='USD'?j/S.set.rate:j}
 function fill(){$('#u1').textContent='('+unit()+')';$('#u2').textContent='('+unit()+')';$('#u3').textContent='('+unit()+')';
  $('#s-w').value=V.weekly!=null?r2(V.weekly):(m?r2(m.cur===V.cur?m.weekly:(V.cur==='USD'?m.weekly/S.set.rate:m.weekly*S.set.rate)):50);
  $('#s-b').value=V.bal!=null?r2(V.bal):(m?r2(m.cur===V.cur?m.bal:(V.cur==='USD'?m.bal/S.set.rate:m.bal*S.set.rate)):0);
  $('#s-t').value=V.target!=null?r2(V.target):'';$('#s-r').value=V.ret!=null?V.ret:(m&&m.ret?m.ret:'');
  $('#s-d').value=V.goalDate||(m&&/^\d{4}$/.test(String(m.year))?m.year+'-12-31':'')}
 fill();
 function val(id){return gn(id)}
 function upd(){V.cur=$('#s-cur').value;V.weekly=val('s-w');V.bal=val('s-b');V.target=val('s-t');V.ret=val('s-r');V.goalDate=$('#s-d').value;save();show()}
 function show(){
  var X=costs();var w=toJ(val('s-w')||0),b=toJ(val('s-b')||0);var tg=val('s-t')!=null&&val('s-t')>0?toJ(val('s-t')):X.net;var ret=val('s-r')||0;
  var auto=!(val('s-t')>0);var pc=tg>0?Math.min(100,b/tg*100):0;
  var h='<div class="card"><h3>Projection</h3><div class="grid g3"><div class="tile"><div class="k">Target '+(auto?'(from Costs page)':'')+'</div><div class="stat">'+M2(tg)+'</div></div><div class="tile"><div class="k">Saved so far</div><div class="stat">'+M2(b)+'</div></div><div class="tile"><div class="k">Still to save</div><div class="stat">'+M2(Math.max(0,tg-b))+'</div></div></div>'+bar(pc)+'<div class="tiny">'+Math.round(pc)+'% of the target</div>';
  var wk=simulate(b,w,tg,ret);
  if(tg<=0)h+='<div class="notice">Set a price on the Loan or Costs page, or type a target.</div>';
  else if(b>=tg)h+='<div class="notice info"><strong>You have reached the target.</strong></div>';
  else if(wk==null)h+='<div class="notice bad">At this weekly amount the target is out of reach. Raise the weekly deposit.</div>';
  else{var d=addWeeks(wk);h+='<div class="notice info"><strong>At '+M(w)+' a week you reach the target in '+wk+' weeks ('+yrsMonths(wk)+'), around '+nice(d)+'.</strong><br><span class="tiny">That is a Friday, so each deposit can go in before Sabbath.</span></div>'}
  var w0=val('s-w')||0;
  var base=(V.cur==='USD'?[w0,100,200,300,500]:[w0,w0*2,w0*3,w0*5,w0*10]).filter(function(x,i,a){return x>0&&a.indexOf(x)===i}).sort(function(x,y){return x-y});
  var opts=base.map(function(x){return toJ(x)});
  if(tg>b)h+='<h3>What if we save more each week?</h3><div class="tw"><table><tr><th class="n">Weekly</th><th class="n">Weeks</th><th>Time</th><th>Ready around</th></tr>'+opts.map(function(x){var k=simulate(b,x,tg,ret);return '<tr class="'+(x===w?'hl':'')+'"><td class="n">'+M(x)+'</td><td class="n">'+(k==null?'-':k)+'</td><td>'+(k==null?'-':yrsMonths(k))+'</td><td>'+(k==null?'-':nice(addWeeks(k)))+'</td></tr>'}).join('')+'</table></div>';
  var gd=$('#s-d').value;
  if(gd&&tg>b){var end=new Date(gd+'T12:00:00');var weeks=Math.floor((end-new Date())/(7*864e5));
   if(weeks>0){var lo=0,hi=tg;for(var i=0;i<50;i++){var mid=(lo+hi)/2;var k=simulate(b,mid,tg,ret);if(k!=null&&k<=weeks)hi=mid;else lo=mid}
    h+='<div class="notice"><strong>To be ready by '+nice(end)+'</strong> ('+weeks+' weeks away) you would need about '+M(hi)+' a week.</div>'}
   else h+='<div class="notice bad">That date has passed.</div>'}
  h+='<p class="tiny">This planner only does the arithmetic. Record real deposits in Master Plan. Nothing here moves money.</p></div>';
  $('#sres').innerHTML=h}
 bindCalc(['s-cur','s-w','s-b','s-t','s-r','s-d'],function(){var old=V.cur;V.cur=$('#s-cur').value;if(old!==V.cur){var cj=function(x){return x==null?null:(old==='USD'?x*S.set.rate:x/S.set.rate)};V.weekly=cj(val('s-w'));V.bal=cj(val('s-b'));V.target=cj(val('s-t'));fill()}upd()});
 var use=$('#s-use');if(use)use.addEventListener('click',function(){V.weekly=null;V.bal=null;V.target=null;V.ret=null;fill();upd()});
 show()}};

pages.road={t:'Roadmap',html:function(){
 var tot=0,done=0;D.ROADMAP.forEach(function(p){p.steps.forEach(function(s){tot++;if(S.rm[s.id])done++})});
 var h='<h1>Home-buying roadmap</h1><p class="lead">Tick each step as you finish it. Steps are in the order NHT and Jamaican practice usually work.</p><div class="card"><div class="stat" id="rcount">'+done+' of '+tot+' steps</div><div id="rbar">'+bar(tot?done/tot*100:0)+'</div></div>';
 D.ROADMAP.forEach(function(p){h+='<div class="ph">'+esc(p.ph)+'</div><div class="card">'+p.steps.map(function(s){return '<label class="chk"><input type="checkbox" data-r="'+s.id+'"'+(S.rm[s.id]?' checked':'')+'><span>'+esc(s.t)+srcs(s.s)+'</span></label>'}).join('')+'</div>'});
 h+='<div class="notice info">Master Plan also has a shorter NHT checklist. This roadmap is separate and does not change it.<br><a href="'+MP_URL+'#/house" target="_blank" rel="noopener">Open Master Plan house checklist</a></div>';
 return h},init:function(){
 $$('[data-r]').forEach(function(c){c.addEventListener('change',function(){if(c.checked)S.rm[c.dataset.r]=true;else delete S.rm[c.dataset.r];save();var tot=0,done=0;D.ROADMAP.forEach(function(p){p.steps.forEach(function(s){tot++;if(S.rm[s.id])done++})});$('#rcount').textContent=done+' of '+tot+' steps';$('#rbar').innerHTML=bar(tot?done/tot*100:0)})})}};

pages.docs={t:'Documents',html:function(){
 var h='<h1>Document checklist</h1><p class="lead">From NHT\'s checklist for all loan types (revised March 2026). Bring originals unless NHT says a copy is fine. Tick what you have. <strong>Never type ID numbers here.</strong></p>'+srcs(['S5','S23']);
 h+='<div class="notice">NHT will not hold the loan interview unless all required documents are presented. Everyone whose name will be on the title must attend.</div>';
 D.DOCS.forEach(function(g){
  h+='<div class="ph">'+esc(g.g)+'</div><div class="card">';
  if(g.who){h+='<div class="tw"><table><tr><th>Document</th><th>'+esc(S.set.n1||'You')+'</th><th>'+esc(S.set.n2||'Co-applicant')+'</th></tr>'+g.items.map(function(i){return '<tr><td>'+esc(i.t)+'</td><td><input type="checkbox" data-d="'+i.id+'|1"'+(S.dc[i.id+'|1']?' checked':'')+' aria-label="'+esc(S.set.n1)+' has this"></td><td><input type="checkbox" data-d="'+i.id+'|2"'+(S.dc[i.id+'|2']?' checked':'')+' aria-label="'+esc(S.set.n2)+' has this"></td></tr>'}).join('')+'</table></div>'}
  else h+=g.items.map(function(i){return '<label class="chk"><input type="checkbox" data-d="'+i.id+'"'+(S.dc[i.id]?' checked':'')+'><span>'+esc(i.t)+'</span></label>'}).join('');
  h+='</div>'});
 h+='<div class="card"><h3>NHT\'s own wording on Power of Attorney</h3><p class="tiny">"If an applicant or co-applicant who resides outside Jamaica is unable to attend the interview, a recorded Power of Attorney must be submitted. The appointee (i.e. the person granting power) is required to, at least attend a preliminary interview with a valid identification. N.B. The appointee must also submit a current medical examination report to be completed by a medical Doctor."</p><p class="tiny">The wording is unclear about who does what. Ask NHT before you arrange it.</p>'+srcs(['S5'])+'<p><a href="https://www.nht.gov.jm/documents-and-forms" target="_blank" rel="noopener">NHT forms to download</a></p></div>';
 return h},init:function(){$$('[data-d]').forEach(function(c){c.addEventListener('change',function(){if(c.checked)S.dc[c.dataset.d]=true;else delete S.dc[c.dataset.d];save()})})}};

/* generic list editor for notes / contacts / homes */
function editor(key,cfg){
 var list=S[key];
 var h='<div class="card"><h3>'+cfg.add+'</h3><form id="f-'+key+'" autocomplete="off"><input type="hidden" name="id">'+cfg.fields.map(function(f){return '<label for="'+key+'-'+f.k+'">'+f.l+'</label>'+(f.a?'<textarea id="'+key+'-'+f.k+'" name="'+f.k+'" rows="3" maxlength="'+f.m+'"></textarea>':(f.p?'<select id="'+key+'-'+f.k+'" name="'+f.k+'"><option value=""></option>'+D.PARISHES.map(function(p){return '<option>'+esc(p)+'</option>'}).join('')+'</select>':'<input id="'+key+'-'+f.k+'" name="'+f.k+'" maxlength="'+(f.m||80)+'"'+(f.money?' inputmode="decimal"':'')+'>'))}).join('')+
  '<div class="row" style="margin-top:10px"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" id="c-'+key+'" hidden>Cancel edit</button><span class="tiny" id="m-'+key+'"></span></div></form></div>';
 h+='<div id="l-'+key+'"></div>';return h}
function editorInit(key,cfg){
 var form=$('#f-'+key);if(!form)return;
 function render(){var box=$('#l-'+key);var list=S[key];box.innerHTML=list.length?list.slice().reverse().map(function(it){return '<div class="item">'+cfg.show(it)+'<div class="row" style="margin-top:6px"><button class="btn sm ghost" data-e="'+it.id+'" type="button">Edit</button><button class="btn sm danger" data-x="'+it.id+'" type="button">Delete</button></div></div>'}).join(''):'<p class="tiny">Nothing saved yet.</p>';
  $$('[data-e]',box).forEach(function(b){b.addEventListener('click',function(){var it=S[key].filter(function(x){return x.id===b.dataset.e})[0];if(!it)return;form.elements.id.value=it.id;cfg.fields.forEach(function(f){var v=it[f.k];form.elements[f.k].value=f.money?(v?(cur()==='USD'?r2(v/S.set.rate):v):''):v});$('#c-'+key).hidden=false;form.scrollIntoView({behavior:'smooth',block:'center'})})});
  $$('[data-x]',box).forEach(function(b){b.addEventListener('click',function(){if(!confirm('Delete this entry?'))return;S[key]=S[key].filter(function(x){return x.id!==b.dataset.x});save();render()})})}
 form.addEventListener('submit',function(e){e.preventDefault();var msg=$('#m-'+key);var it={};var bad=false;
  cfg.fields.forEach(function(f){var v=form.elements[f.k].value.trim();if(f.money)v=v===''?0:(cur()==='USD'?num(v)*S.set.rate:num(v));else if(!f.phone&&guard(v))bad=true;it[f.k]=v});
  if(bad){msg.textContent='That looks like a long ID or account number. Please do not store those here.';return}
  if(!it[cfg.req]){msg.textContent='Please fill in "'+cfg.reqLabel+'".';return}
  var id=form.elements.id.value;if(id){var cur0=S[key].filter(function(x){return x.id===id})[0];if(cur0)Object.keys(it).forEach(function(k){cur0[k]=it[k]})}else{it.id=uid();S[key].push(it)}
  save();form.reset();form.elements.id.value='';$('#c-'+key).hidden=true;msg.textContent='Saved.';render()});
 $('#c-'+key).addEventListener('click',function(){form.reset();form.elements.id.value='';$('#c-'+key).hidden=true});
 render()}
function link(u,t){return /^https?:\/\//i.test(u)?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t||u)+'</a>':esc(u)}
var NOTES={add:'Add a note',req:'t',reqLabel:'Title',fields:[{k:'t',l:'Title',m:120},{k:'x',l:'Note',a:1,m:2000}],show:function(i){return '<strong>'+esc(i.t)+'</strong><div style="white-space:pre-wrap">'+esc(i.x)+'</div>'}};
var CONTACTS={add:'Add a contact',req:'n',reqLabel:'Name',fields:[{k:'n',l:'Name',m:80},{k:'r',l:'Role (attorney, surveyor, NHT officer, bank...)',m:80},{k:'p',l:'Phone',m:40,phone:1},{k:'e',l:'Email',m:80,phone:1},{k:'x',l:'Notes',a:1,m:500}],show:function(i){return '<strong>'+esc(i.n)+'</strong>'+(i.r?' <span class="pill">'+esc(i.r)+'</span>':'')+(i.p?'<div>Phone: <a href="tel:'+esc(i.p.replace(/[^+\d]/g,''))+'">'+esc(i.p)+'</a></div>':'')+(i.e?'<div>Email: <a href="mailto:'+esc(i.e)+'">'+esc(i.e)+'</a></div>':'')+(i.x?'<div class="tiny" style="white-space:pre-wrap">'+esc(i.x)+'</div>':'')}};
var HOMES={add:'Save a home to watch',req:'t',reqLabel:'Name or address',fields:[{k:'t',l:'Name or area (no personal data)',m:100},{k:'parish',l:'Parish',p:1,m:30},{k:'u',l:'Link to the listing',m:300,phone:1},{k:'pr',l:'Asking price',money:1},{k:'x',l:'Notes',a:1,m:500}],show:function(i){return '<strong>'+esc(i.t)+'</strong>'+(i.parish?' <span class="pill">'+esc(i.parish)+'</span>':'')+(i.pr?'<div>Asking price '+M2(i.pr)+'</div>':'')+(i.u?'<div>'+link(i.u,'Open listing')+'</div>':'')+(i.x?'<div class="tiny" style="white-space:pre-wrap">'+esc(i.x)+'</div>':'')}};

pages.homes={t:'Homes',html:function(){
 var h='<h1>Schemes and listings</h1><p class="lead">Links to NHT\'s official schemes and to property sites. This app does not show or invent listings. Save the ones you like below.</p>';
 h+='<div class="card"><h2>NHT housing schemes</h2><p class="tiny">From NHT\'s Housing Schemes page, checked '+D.CHECKED+'. Applications are online only. The page lists more developments and dates change, so always check the live page.</p>'+
  '<div class="tw"><table><tr><th>Scheme</th><th>Parish</th><th>Details</th></tr>'+D.SCHEMES.map(function(s){return '<tr><td>'+esc(s.n)+'</td><td>'+esc(s.p)+'</td><td>'+esc(s.d)+'</td></tr>'}).join('')+'</table></div>'+
  '<div class="notice"><strong>For us as overseas contributors:</strong> NHT picks scheme buyers by points, and NHT says applicants must live and/or work in the parish where the scheme is. Scheme houses get 100% financing, but living in the US may rule you out. Ask NHT. The Open Market route (buy from a private seller) is the usual path for overseas contributors.'+srcs(['S31','S1'])+'</div>'+
  '<div class="row"><a class="btn" href="https://www.nht.gov.jm/housing-schemes" target="_blank" rel="noopener">NHT schemes page</a><a class="btn ghost" href="https://www.nht.gov.jm/nht-private-treaty" target="_blank" rel="noopener">NHT private treaty list</a></div>'+srcs(['S16','S33'])+'</div>';
 h+='<div class="card"><h2>Search by parish</h2><div class="row"><select id="h-par" style="max-width:260px">'+D.PARISHES.map(function(p){return '<option>'+esc(p)+'</option>'}).join('')+'</select><button class="btn" id="h-go" type="button">Search the web</button></div><p class="tiny">Opens a normal web search in a new tab. Listings come from those sites, not from this app.</p></div>';
 h+='<div class="card"><h2>Property and land sites</h2>'+D.SITES.map(function(s){return '<div class="item"><a href="'+esc(s.u)+'" target="_blank" rel="noopener"><strong>'+esc(s.n)+'</strong></a><div class="tiny">'+esc(s.d)+'</div></div>'}).join('')+'<p class="tiny">Check a seller has a registered title and use your own attorney before paying any deposit.'+srcs(['S23'])+'</p></div>';
 h+='<h2>Homes I\'m watching</h2>'+editor('homes',HOMES);
 return h},init:function(){$('#h-go').addEventListener('click',function(){var p=$('#h-par').value;window.open('https://www.google.com/search?q='+encodeURIComponent('houses for sale '+p+' Jamaica'),'_blank','noopener')});editorInit('homes',HOMES)}};

pages.notes={t:'Notes',html:function(){
 var C=D.CONTACTS;
 var h='<h1>Notes and contacts</h1><p class="lead">Your own notes and phone book for the purchase. Do not store ID, bank or card numbers, PINs or passwords.</p>';
 h+='<div class="card"><h2>NHT official contacts</h2><div class="grid g2"><div><h3>For people living overseas</h3>'+C.overseas.map(function(c){return '<div class="item"><div class="tiny">'+esc(c.l)+'</div><a href="tel:'+c.tel+'"><strong>'+esc(c.v)+'</strong></a></div>'}).join('')+'</div><div><h3>In Jamaica</h3>'+C.home.map(function(c){return '<div class="item"><div class="tiny">'+esc(c.l)+'</div><a href="tel:'+c.tel+'"><strong>'+esc(c.v)+'</strong></a></div>'}).join('')+'<div class="item"><div class="tiny">Email (from NHT\'s 2023 buyer guide)</div><a href="mailto:'+C.email+'"><strong>'+C.email+'</strong></a></div></div></div><p class="tiny">'+esc(C.hours)+'</p>'+srcs(['S12','S23'])+'</div>';
 h+='<h2>My contacts</h2>'+editor('contacts',CONTACTS)+'<h2>My notes</h2>'+editor('notes',NOTES);
 return h},init:function(){editorInit('contacts',CONTACTS);editorInit('notes',NOTES)}};

pages.info={t:'NHT Info',html:function(){
 var h='<h1>NHT facts and sources</h1><p class="lead">What NHT and other credible sources say, checked '+D.CHECKED+'. Every block shows where it came from.</p>';
 h+='<div class="card"><h2>Launch NHT (opens in a new tab)</h2><p class="tiny">Launch buttons only. This app never asks for a login, TRN, NHT number, bank or card number.</p><div class="launch">'+D.LAUNCH.map(function(l){return '<a class="btn '+(l.k==='primary'?'gold':'ghost')+'" href="'+esc(l.u)+'" target="_blank" rel="noopener">'+esc(l.n)+'</a>'}).join('')+'</div></div>';
 h+='<div class="card"><h2>Loan types and limits</h2><div class="tw"><table><tr><th>Loan</th><th>What it is for</th><th>Limit (J$)</th></tr>'+D.LOAN_TYPES.map(function(t){return '<tr><td><strong>'+esc(t.n)+'</strong></td><td>'+esc(t.w)+srcs(t.s)+'</td><td>'+esc(t.l)+'</td></tr>'}).join('')+'</table></div><p class="tiny">All limits are subject to affordability and other conditions.</p></div>';
 h+='<div class="card" id="rates"><h2>Interest rates and service charge</h2><div class="tw"><table><tr><th>Weekly income (J$)</th><th class="n">Interest</th><th class="n">Service charge</th></tr>'+
  '<tr><td>Minimum wage to 30,000.99</td><td class="n">0%</td><td class="n">0%</td></tr><tr><td>30,001 to 42,000.99</td><td class="n">2%</td><td class="n">2%</td></tr><tr><td>42,001 to 100,000.99</td><td class="n">4%</td><td class="n">5%</td></tr><tr><td>100,001 and above</td><td class="n">5%</td><td class="n">5%</td></tr></table></div>'+
  '<ul style="font-size:.92rem"><li>Co-applicants: one rate on the whole loan, from the average of everyone\'s income.'+srcs(['S2','S22'])+'</li><li>Teachers, nurses, firefighters, police and security-force members get 1 point off (5 to 10 years of service) or 2 points off (over 10 years) since July 1, 2026. Not for us unless one of us does that work.'+srcs(['S21','S2'])+'</li><li>Service charge by income: 0%, 2%, 5% from July 1, 2025.'+srcs(['S19','S20'])+'</li><li>Contributors earning more than J$30,000.99 a week must apply through an EFMP partner bank or credit union (NHT rate applies to the NHT part).'+srcs(['S14'])+'</li></ul></div>';
 h+='<div class="card"><h2>Age and the loan term (we are 58)</h2><ul style="font-size:.92rem"><li>NHT: up to <strong>40 years to repay</strong>, and "affordability is determined by your age and also your income".'+srcs(['S2'])+'</li><li>NHT\'s loan guide: "up to 40 years or age 70 to repay most loans". A 2009 Gleaner report says the age-70 cap exists because NHT\'s insurers will not cover beyond 70.'+srcs(['S24','S25'])+'</li><li>Who can apply: 18 to 70. NHT\'s March 2026 checklist says 18 to 65, with conditions from 65 to 70.'+srcs(['S3','S5'])+'</li><li><strong>At 58 that leaves 12 years</strong> (70 minus 58) instead of 40, which raises the monthly payment a lot. This is my reading of the age-70 rule; the eligibility letter shows the official term.</li><li>NHT mortgage life insurance stays valid while the borrower has not passed 75.'+srcs(['S24'])+'</li></ul></div>';
 h+='<div class="card"><h2>Contributions and living overseas</h2><ul style="font-size:.92rem"><li>Employed or self-employed: 52 weekly contributions, 13 in the last 26 weeks, and currently contributing.'+srcs(['S3','S5'])+'</li><li>Overseas voluntary contributor: pay <strong>3%</strong> of gross earnings (or 3% of net business income) monthly, in the currency you earn; NHT converts at the Bank of Jamaica rate. Need 104 weeks, 52 of them just before applying.'+srcs(['S6','S7','S5'])+'</li><li>Voluntary contributors\' mortgages and refunds are in Jamaican dollars.'+srcs(['S7'])+'</li><li>Joint mortgage with a spouse: any two contributors can co-apply; three family members with kinship ties can co-apply if the home has two or more bedrooms.'+srcs(['S2','S31'])+'</li><li>NHT says you can ask for an eligibility letter at an NHT office if you are a voluntary contributor or co-applying.'+srcs(['S13'])+'</li></ul></div>';
 h+='<div class="card"><h2>Deposit and closing costs</h2><ul style="font-size:.92rem"><li>Open Market: NHT finances up to 95%. You pay at least 5% to the seller\'s attorney.'+srcs(['S19','S5'])+'</li><li>Since July 1, 2025 the deposit is 2% for people earning under J$30,000 a week buying a home up to J$14M. Not our band.'+srcs(['S19','S18'])+'</li><li>NHT may let you use refund money not yet due (Contribution Refund Towards Deposit, up to 6 years of contributions) if you are not a homeowner.'+srcs(['S3'])+'</li><li>Fees to budget: attorney, valuation, surveyor, registration, stamp duty (J$5,000 split) and the NHT service charge. Transfer tax (2%) is the seller\'s.'+srcs(['S26','S27','S23'])+'</li><li>Required papers: see the Documents page.'+srcs(['S5'])+'</li></ul></div>';
 h+='<div class="card" id="pay"><h2>How to pay NHT</h2><div class="notice info"><strong>Online: credit cards only.</strong> NHT Online and the NHT mobile app accept Visa, Mastercard and NCB KeyCard credit cards. <strong>Debit cards are not accepted online.</strong> In an NHT branch or service centre you can pay with a credit or debit card or a cheque. Cash is accepted at branch offices only, not service centres.'+srcs(['S11','S10'])+'</div>'+
  '<ul style="font-size:.92rem"><li>Mortgage payment is due on the 1st. Pay by the 15th to avoid late fees.'+srcs(['S10'])+'</li><li>Other ways: Bill Express outlets (Jamaica, USA, UK and Canada), partner banks (Scotiabank, NCB, JN, Sagicor, FirstCaribbean), standing order, telephone banking.'+srcs(['S10'])+'</li><li>Voluntary contributions: monthly at any NHT office or on NHT\'s online portal. Due by the last day of the month; pay by the 15th of the next month.'+srcs(['S6','S7'])+'</li><li>Extra payments can cut the loan: send NHT written instructions so they reduce principal.'+srcs(['S10'])+'</li></ul></div>';
 h+='<div class="card" id="refund"><h2>Contribution refunds</h2><ul style="font-size:.92rem"><li>"Regular" refund: you can apply in the <strong>8th year</strong> after the contribution was made (so after 7 full years). NHT pays refunds back to 2018 since January 1, 2026.'+srcs(['S8'])+'</li><li>Refund goes only to the contributor\'s name. Apply and check status on NHT Online.'+srcs(['S8'])+'</li><li>Overseas contributors: NHT told the Observer (Oct 2026) refunds to people abroad go to a Jamaican commercial bank account. JMMB Bank is one of the payment banks NHT lists.'+srcs(['S29','S8'])+'</li><li>Special (full) refunds go to retirees, invalidity pensioners, expatriates who are leaving the island, and agents of the deceased. NHT says a Jamaican migrating to another country does not qualify.'+srcs(['S9'])+'</li></ul>'+
  '<h3>Refund check</h3><label for="rf-y">Year the contributions were made</label><input id="rf-y" class="bind" inputmode="numeric" maxlength="4" style="max-width:160px" placeholder="e.g. 2018"><div id="rf-r" class="notice info" style="margin-top:10px">Type a year to see when it can be refunded.</div>'+
  '<div class="row"><a class="btn" href="https://online.nht.gov.jm/" target="_blank" rel="noopener">Refund status on NHT Online</a><a class="btn ghost" href="https://www.nht.gov.jm/refunds" target="_blank" rel="noopener">NHT refunds page</a></div></div>';
 h+='<div class="card"><h2>What changed in 2023 to 2026</h2><ul style="font-size:.92rem"><li><strong>July 1, 2023:</strong> new income bands with a 5% top band.'+srcs(['S22'])+'</li><li><strong>June 16, 2025:</strong> limits raised to J$9M / J$17M / J$23M (Open Market) and J$11M / J$17M / J$23M (Build on Own Land).'+srcs(['S17'])+'</li><li><strong>July 1, 2025:</strong> lower service charges, 2% deposit for the lowest income band, wider Home Grant.'+srcs(['S18','S19','S20'])+'</li><li><strong>January 1, 2026:</strong> refunds open for 2018 and earlier.'+srcs(['S8'])+'</li><li><strong>July 1, 2026:</strong> rate cuts for teachers, nurses, firefighters, police and security forces; up to J$2M deposit advance for people 35 and under; at least 20% of scheme homes for people 35 and under.'+srcs(['S21'])+'</li><li>NHT also lists Hurricane Melissa relief (loan, grant, payment pause) for affected homeowners. Ask about peril insurance when you pick an area.'+srcs(['S33'])+'</li></ul></div>';
 h+='<div class="card"><h2>Gaps: what I could not find</h2><ul style="font-size:.92rem"><li>NHT does not publish how the age rule shortens the term beyond "up to 40 years or age 70". It also does not say if the older of two co-applicants sets the term. Ask for the eligibility letter.</li><li>NHT does not publish its payment-to-income affordability ratio.</li><li>Not published: how income bands treat US-dollar earnings, and whether a home owned abroad counts as "homeowner".</li><li>Not published: whether overseas voluntary contributors can use the refund-toward-deposit option.</li><li>I found <strong>no NHT office or representative in the US</strong>. NHT lists overseas customer-care phone lines only.'+srcs(['S12'])+'</li><li>Two NHT FAQ pages on contributions and on debit cards did not load when I checked, so those points rely on NHT\'s search listings and the Loan Payments page.</li><li>Fee rates on the Costs page come from a private 2026 guide, not the government. Attorneys set their own fees.</li><li>I did not collect EFMP lender terms or timelines (for example JMMB Bank). Ask the lender.</li></ul></div>';
 h+='<div class="card"><h2>All sources</h2><ol style="font-size:.88rem">'+Object.keys(D.SOURCES).map(function(k){var s=D.SOURCES[k];return '<li><a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.t)+'</a> <span class="tiny">- '+esc(s.d)+'</span></li>'}).join('')+'</ol></div>';
 return h},init:function(){
 var el=$('#rf-y');el.addEventListener('input',function(){var y=parseInt(el.value,10),box=$('#rf-r');var now=new Date().getFullYear();
  if(!(y>=1976&&y<=now)){box.className='notice info';box.textContent='Type a year to see when it can be refunded.';return}
  var from=y+8;
  if(from<=now){box.className='notice info';box.innerHTML='<strong>Contributions from '+y+' should be refundable now</strong> (8th year after is '+from+'). NHT says refunds for 2018 and earlier opened January 1, 2026. Check the status on NHT Online.'}
  else{box.className='notice';box.innerHTML='<strong>Contributions from '+y+' become refundable in '+from+'.</strong> That is '+(from-now)+' year'+(from-now>1?'s':'')+' from now, based on NHT\'s 8th-year rule. To use contributions that are not yet due toward a deposit, ask NHT about its Contribution Refund Towards Deposit option.'}})}};

pages.set={t:'Settings',html:function(){
 var s=S.set;
 var h='<h1>Settings and backup</h1><div class="card"><h2>Exchange rate</h2><label for="x-rate">Jamaican dollars per US$1</label><input id="x-rate" class="bind" inputmode="decimal" value="'+s.rate+'" style="max-width:200px"><div class="tiny">Default J$159.12 from the Jamaica Observer\'s December 3, 2026 forex headline. Edit it any time.'+srcs(['S28'])+'</div>'+
  '<div class="row" style="margin-top:8px"><button class="btn sm" id="x-def" type="button">Reset to J$159.12</button></div></div>';
 h+='<div class="card"><h2>Backup your data</h2><p class="tiny">Everything lives only in this browser. Save a backup file now and then, and before you clear browser data. The file holds only what you typed in this app.</p><div class="row"><button class="btn" id="b-exp" type="button">Download backup (JSON)</button><label class="btn ghost" style="margin:0">Restore from backup<input id="b-imp" type="file" accept="application/json,.json" hidden></label></div><div id="b-msg" class="tiny" style="margin-top:8px"></div></div>';
 h+='<div class="card"><h2>Start over</h2><p class="tiny">Erases this app\'s saved data on this device. Master Plan is not touched.</p><button class="btn danger" id="b-reset" type="button">Erase my data in this app</button></div>';
 h+='<div class="card"><h2>Linked apps</h2><p>Master Plan (JMMB $50 a week, house checklist, debt payoff): <a href="'+MP_URL+'" target="_blank" rel="noopener">open Master Plan</a>. My NHT Home only reads Master Plan\'s saved numbers (<code>mp-state</code>) and never changes them.</p></div>';
 return h},init:function(){
 function rate(){var v=gn('x-rate');if(v>0){S.set.rate=v;save()}}
 $('#x-rate').addEventListener('input',rate);$('#x-def').addEventListener('click',function(){S.set.rate=159.12;save();$('#x-rate').value='159.12'});
 $('#b-exp').addEventListener('click',function(){var b=new Blob([JSON.stringify({app:'my-nht-home',schema:1,exportedAt:new Date().toISOString(),data:S},null,1)],{type:'application/json'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-nht-home-backup-'+ds(new Date())+'.json';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);$('#b-msg').textContent='Backup downloaded.'});
 $('#b-imp').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||o.app!=='my-nht-home'||!o.data)throw 0;if(!confirm('Replace what is in this app with the backup?'))return;var n=DEF();merge(n,o.data);S=n;save();$('#b-msg').textContent='Backup restored.';route()}catch(x){$('#b-msg').textContent='That file is not a My NHT Home backup.'}};r.readAsText(f)});
 $('#b-reset').addEventListener('click',function(){if(confirm('Erase all data saved in My NHT Home on this device?')){S=DEF();save();route()}})}};

/* ---------- router ---------- */
var ORDER=['home','elig','loan','afford','costs','save','road','docs','homes','info','notes','set'];
function route(){
 var h=(location.hash||'#/home').replace('#/','').split('?')[0];if(!pages[h])h='home';
 var p=pages[h];$('#view').innerHTML=p.html();
 $('#nav').innerHTML=ORDER.map(function(k){return '<a href="#/'+k+'" class="'+(k===h?'on':'')+'">'+pages[k].t+'</a>'}).join('');
 $$('.cur button').forEach(function(b){b.classList.toggle('on',b.dataset.cur===cur())});
 document.title=(h==='home'?'':pages[h].t+' - ')+'My NHT Home';
 p.init();window.scrollTo(0,0);
 var on=$('#nav a.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
}
$$('.cur button').forEach(function(b){b.addEventListener('click',function(){S.set.cur=b.dataset.cur;save();route()})});
window.addEventListener('hashchange',route);
route();

/* ---------- service worker + update banner ---------- */
if('serviceWorker' in navigator){
 window.addEventListener('load',function(){
  var had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(function(reg){
   reg.addEventListener('updatefound',function(){var nw=reg.installing;if(!nw)return;nw.addEventListener('statechange',function(){if(nw.state==='installed'&&navigator.serviceWorker.controller)$('#update').hidden=false})});
   setInterval(function(){reg.update().catch(function(){})},30*60*1000);
  }).catch(function(){});
  navigator.serviceWorker.addEventListener('controllerchange',function(){if(had)$('#update').hidden=false;had=true});
  $('#updBtn').addEventListener('click',function(){location.reload()});
 });
}
})();
