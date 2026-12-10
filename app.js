// Bloom prototype logic: teacher chat, advisor approval, student log.
// Rules-based parsing only; no AI calls, no network, nothing is stored or sent.
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function famMsg(e){const r=S[e.sid];const w=soft(e.what);
 if(e.kind==='gd')return `Dear ${r.family} family: we wanted to share some good news. Today ${r.first} ${w} (${e.when}). Thank you for your support at home.`;
 return `Dear ${r.family} family: we want to let you know that today ${r.first} ${w} (${e.when}). We’d love to work on this together. — ${r.grade.split(' · ')[1]} advisor`;}
for(const e of log)e.msg=famMsg(e);

/* ---------- tabs ---------- */
function go(v){view=v;document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',t.dataset.v==v));document.querySelectorAll('.view').forEach((s,i)=>s.classList.toggle('on',i==v));if(v==1)renderQ();if(v==2)renderLog();}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>go(+t.dataset.v));
function badge(){const n=log.filter(e=>e.status==='pending').length;$('#pc').textContent=n||'';}

/* ---------- chat ---------- */
const chat=$('#chat');
function step(n){document.querySelectorAll('#steps li').forEach(li=>li.classList.toggle('on',+li.dataset.s===n));}
function me(t){const d=document.createElement('div');d.className='me';d.textContent=t;chat.append(d);chat.scrollTop=1e6;}
function bot(html){const d=document.createElement('div');d.className='bot';d.innerHTML='<span class="who"><img src="assets/mark.png" alt="">Bloom</span>'+html;chat.append(d);chat.scrollTop=1e6;return d;}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function think(){const d=bot('<span class="dots"><i></i><i></i><i></i></span>');await wait(650);d.remove();}
const EX=['Jayden forgot his math homework again','Maria and Luis argued at lunch','Ana helped a new student find her classes, so kind'];
function start(){chat.innerHTML='';step(1);
 const b=bot('<p>Hi Ms. Daniels. What did you notice today? Try one of these, or type your own.</p><div class="chips"></div>');
 const c=b.querySelector('.chips');EX.forEach(x=>{const k=document.createElement('button');k.className='chip';k.textContent=x;k.onclick=()=>handle(x);c.append(k);});}
let draft=null;

function parse(t){
 const low=t.toLowerCase();let ids=[],amb=[];
 for(const f of [...new Set(ROSTER.map(r=>r.first))]){
  if(!new RegExp('\\b'+f.toLowerCase()+'\\b').test(low))continue;
  const m=ROSTER.filter(r=>r.first===f);const full=m.find(r=>low.includes((r.first+' '+r.last).toLowerCase()));
  if(full)ids.push(full.id);else if(m.length>1)amb.push(f);else ids.push(m[0].id);}
 let when=null;const pm=low.match(/\b(1st|2nd|3rd|4th|5th|6th|first|second|third|fourth|fifth|sixth)\s+period\b/);
 if(pm){const map={first:'1st',second:'2nd',third:'3rd',fourth:'4th',fifth:'5th',sixth:'6th'};const k=map[pm[1]]||pm[1];when=DAY.find(d=>d.startsWith(k));}
 else for(const w of ['lunch','arrival','advisory','dismissal'])if(low.includes(w)){when=DAY.find(d=>d.toLowerCase()===w);}
 let kind='ot';
 if(/homework|forgot|notebook|book|materials|calculator|supplies/.test(low))kind='hw';
 if(/argu|fight|pushed|rude|disrespect|phone|yell|bully|hit/.test(low))kind='bh';
 if(/late|tardy|absent|skipp/.test(low))kind='at';
 if(/help|great|proud|kind|excellent|amazing|led |improv|thank/.test(low))kind='gd';
 let what=t;
 for(const r of ROSTER)what=what.replace(new RegExp('\\b'+r.first+'\\s+'+r.last+'\\b','ig'),'');
 for(const r of ROSTER)what=what.replace(new RegExp('\\b'+r.first+'\\b','ig'),'');
 what=what.replace(/^\s*(and|&)\s+/i,'').replace(/\s+(and|&)\s+(?=[a-z])/i,' ').replace(/\b(at|during|in)\s+(lunch|arrival|advisory|dismissal)\b/ig,'').replace(/\b(in|during)\s+(1st|2nd|3rd|4th|5th|6th|first|second|third|fourth|fifth|sixth)\s+period\b/ig,'').replace(/,?\s*so kind\b/i,'').replace(/\s{2,}/g,' ').trim().replace(/[.!]$/,'');
 if(!what)what='(details to add)';
 return {ids,amb,when,kind,what,text:t};}

async function handle(t){
 if(!t.trim())return;me(t);step(2);await think();
 draft=parse(t);next();}
function next(){
 const d=draft;
 if(d.amb.length){const f=d.amb.shift();const opts=ROSTER.filter(r=>r.first===f);
  const b=bot(`<p>There are two students named ${esc(f)}. Which one?</p><div class="chips"></div>`);
  const c=b.querySelector('.chips');opts.forEach(r=>{const k=document.createElement('button');k.className='chip';k.innerHTML=`${esc(r.first)} ${esc(r.last)}<br><small>${esc(r.grade)}</small>`;k.onclick=()=>{c.querySelectorAll('button').forEach(x=>x.disabled=true);me(r.first+' '+r.last);d.ids.push(r.id);next();};c.append(k);});return;}
 if(!d.ids.length){const b=bot('<p>Who is this about?</p><div class="chips"></div>');const c=b.querySelector('.chips');
  ROSTER.forEach(r=>{const k=document.createElement('button');k.className='chip';k.innerHTML=`${esc(r.first)} ${esc(r.last)}<br><small>${esc(r.grade)}</small>`;k.onclick=()=>{c.querySelectorAll('button').forEach(x=>x.disabled=true);me(r.first+' '+r.last);d.ids.push(r.id);next();};c.append(k);});return;}
 if(!d.when){const b=bot('<p>When did it happen? Here is today’s schedule.</p><div class="chips"></div>');const c=b.querySelector('.chips');
  DAY.forEach(w=>{const k=document.createElement('button');k.className='chip';k.textContent=w;k.onclick=()=>{c.querySelectorAll('button').forEach(x=>x.disabled=true);me(w);d.when=w;next();};c.append(k);});return;}
 showDraft();}
function showDraft(){step(3);const d=draft;
 const entries=d.ids.map(sid=>{const e={sid,what:d.what,kind:d.kind,when:d.when,date:today,by:'Ms. Daniels'};e.msg=famMsg(e);return e;});
 const names=entries.map(e=>`${esc(S[e.sid].first)} ${esc(S[e.sid].last)} <small style="color:var(--muted)">${esc(S[e.sid].grade)}</small>`).join('<br>');
 const b=bot(`<p>Here’s the draft${entries.length>1?` (one log per student)`:''}. Nothing is sent until an adult approves it.</p>
 <div class="card"><dl><dt>Student${entries.length>1?'s':''}</dt><dd>${names}</dd><dt>What happened</dt><dd>${esc(d.what)}</dd><dt>Type</dt><dd>${esc(KINDS[d.kind])}</dd><dt>When</dt><dd>${esc(d.when)}</dd><dt>Date &amp; time</dt><dd>${today} · 10:42 a.m.<span class="auto">automatic</span></dd></dl>
 <div class="fam"><b>Message to the family${soft(d.what)!==d.what?' · Bloom rewrote it in respectful words':''}</b>${esc(entries[0].msg)}</div>
 <div class="row"><button class="btn">Log it</button><button class="btn ghost">Start over</button></div></div>`);
 const [ok,again]=b.querySelectorAll('button');
 ok.onclick=async()=>{ok.disabled=again.disabled=true;for(const e of entries){e.id=nid++;e.status='pending';log.push(e);}badge();step(4);
  await think();const n=bot(`<p class="done">Logged. It’s waiting for the advisor’s approval.</p><div class="chips"><button class="chip">See it as the advisor →</button><button class="chip">Log something else</button></div>`);
  const [a,s]=n.querySelectorAll('button');a.onclick=()=>go(1);s.onclick=start;};
 again.onclick=()=>{ok.disabled=again.disabled=true;start();};}
$('#form').onsubmit=e=>{e.preventDefault();const v=$('#msg').value;$('#msg').value='';handle(v);};

/* ---------- advisor ---------- */
function renderQ(){const q=$('#queue');const p=log.filter(e=>e.status==='pending');
 if(!p.length){q.innerHTML='<div class="empty">All caught up. New logs from teachers appear here.</div>';return;}
 q.innerHTML=p.map(e=>`<div class="card item" data-id="${e.id}"><div class="hd"><b>${esc(S[e.sid].first)} ${esc(S[e.sid].last)}</b><span>${esc(S[e.sid].grade)} · ${esc(e.date)} · by ${esc(e.by)}</span></div>
 <p style="margin:6px 0 0"><span class="tag ${e.kind==='gd'?'good':''}">${esc(KINDS[e.kind])}</span>${esc(e.what)} · ${esc(e.when)}</p>
 <div class="fam"><b>Message to the family</b><span class="mt">${esc(e.msg)}</span></div>
 <div class="row"><button class="btn" data-a="ok">Approve and send</button><button class="btn ghost" data-a="ed">Edit message</button></div></div>`).join('');
 q.querySelectorAll('.item').forEach(card=>{const e=log.find(x=>x.id==card.dataset.id);
  card.querySelector('[data-a=ok]').onclick=()=>{const ta=card.querySelector('textarea');if(ta)e.msg=ta.value;e.status='sent';badge();pick=e.sid;card.innerHTML=`<p class="done" style="margin:0">Approved. Sent to the ${esc(S[e.sid].family)} family and added to ${esc(S[e.sid].first)}’s log.</p><div class="row"><button class="btn ghost">Open ${esc(S[e.sid].first)}’s log →</button></div>`;card.querySelector('button').onclick=()=>go(2);};
  card.querySelector('[data-a=ed]').onclick=ev=>{const f=card.querySelector('.fam');if(f.querySelector('textarea'))return;const ta=document.createElement('textarea');ta.value=e.msg;ta.setAttribute('aria-label','Message to the family');f.querySelector('.mt').replaceWith(ta);ta.focus();ev.target.disabled=true;};});}

/* ---------- student log ---------- */
function renderLog(){
 $('#stu').innerHTML=ROSTER.map(r=>`<button class="chip" aria-pressed="${r.id===pick}" data-id="${r.id}">${esc(r.first)} ${esc(r.last)}<br><small>${esc(r.grade)}</small></button>`).join('');
 $('#stu').querySelectorAll('button').forEach(b=>b.onclick=()=>{pick=b.dataset.id;renderLog();});
 const mine=log.filter(e=>e.sid===pick&&e.status==='sent');
 const good=mine.filter(e=>e.kind==='gd').length,need=mine.length-good;
 $('#sum').innerHTML=`<div class="card"><span class="n">${mine.length}</span><span class="l">logs approved</span></div><div class="card"><span class="n">${good}</span><span class="l">strengths and good news</span></div><div class="card"><span class="n">${need}</span><span class="l">things to follow up</span></div>`;
 const counts={};mine.forEach(e=>{if(e.kind!=='gd')counts[e.kind]=(counts[e.kind]||0)+1;});
 const top=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0];const r=S[pick];
 $('#pat').innerHTML=top&&top[1]>=2?`<div class="card pat"><b>Pattern found</b><p>${esc(KINDS[top[0]])} logged ${top[1]} times in the last two weeks${new Set(mine.filter(e=>e.kind===top[0]).map(e=>e.by)).size>1?', by different adults':''}.</p><b style="margin-top:10px">Suggested goal for the advisor and family</b><p>${esc(GOALS[top[0]])}</p><p class="note" style="margin-top:8px">The advisor can keep it, change it, or write her own, then agree on it with the family.</p></div>`
 :`<div class="card"><b style="font-size:13px;color:var(--cyd)">No pattern yet</b><p style="margin:4px 0 0">Bloom suggests a goal only when the same thing comes up more than once.</p></div>`;
 $('#tl').innerHTML=mine.length?mine.slice().reverse().map(e=>`<li><time>${esc(e.date)}</time><div class="card"><span class="tag ${e.kind==='gd'?'good':''}">${esc(KINDS[e.kind])}</span>${esc(r.first)} ${esc(e.what)} <span style="color:var(--muted)">· ${esc(e.when)} · ${esc(e.by)}</span></div></li>`).join(''):`<li><time></time><div class="empty">Nothing approved yet for ${esc(r.first)}.</div></li>`;}

badge();start();
