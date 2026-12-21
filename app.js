'use strict';
const T = {
ar:{app:'برايم',home:'الرئيسية',track:'الحضور',goals:'أهدافي',set:'الإعدادات',left:'يوم فاضل',day:'يوم',week:'أسبوع',month:'شهر',year:'سنة',hour:'ساعة',min:'دقيقة',sec:'ثانية',
and:'و',until:'لحد',passed:'من المدة عدّى',today:'النهارده',done:'كملت',slip:'وقعت',shield:'درع',streak:'سلسلة حالية',best:'أطول سلسلة',total:'أيام كملتها',
shields:'دروع متاحة',shieldHelp:'كل 7 أيام كاملين يدّوك درع (أقصى حاجة 3). الدرع يحمي السلسلة في يوم صعب.',note:'ملاحظة اليوم',energy:'طاقتك النهارده',clear:'امسح تسجيل اليوم',
saved:'اتحفظ',great:'برافو! يوم جديد في البرايم 🔥',back:'عادي، المهم ترجع. ابدأ من دلوقتي 💪',noShield:'مفيش دروع متاحة لسه',pillars:'أركان البرايم',pillarsHelp:'عادات صغيرة تعملها كل يوم',add:'إضافة',newHabit:'عادة أو هدف جديد',
badges:'محطات الإنجاز',urge:'🆘 لحظة ضعف؟ دوس هنا',breathe:'خد نفس مع الدايرة: شهيق وهي بتكبر، زفير وهي بتصغر',why:'ليه بدأت',whyPh:'اكتب السبب اللي مخليك تكمل',capsule:'رسالة للمستقبل',capsulePh:'اكتب رسالة لنفسك تتفتح يوم النهاية',locked:'مقفولة لحد',save:'حفظ',close:'تمام، أنا أقوى',ok:'إغلاق',
share:'📤 شارك إنجازي',shareBtn:'شارك',download:'حمّل الصورة',shareTitle:'أنا كملت',shareSub:'يوم في البرايم',
goalName:'اسم الرحلة',start:'تاريخ البداية',target:'تاريخ النهاية',color:'الألوان',custom:'لونين من اختيارك',mode:'الوضع',dark:'غامق',light:'فاتح',shape:'شكل الأيام',squares:'مربعات',circles:'دوائر',
backup:'نسخة احتياطية',export:'تصدير',import:'استيراد',reset:'مسح كل البيانات',confirm:'متأكد؟ كل بياناتك هتتمسح',badDate:'تاريخ النهاية لازم يكون بعد البداية',badFile:'الملف مش صحيح',noStore:'المتصفح مش سامح بالحفظ',finished:'وصلت لنهاية المدة 🎉',
defName:'رحلة استرجاع البرايم',defHabits:['نوم بدري','رياضة','من غير سوشيال زيادة'],
quotes:['يوم واحد كل مرة.','الاستمرار أهم من الكمال.','اللي فات درس، والنهارده فرصة.','خطوة صغيرة أحسن من وقوف.','انت بتبني نسخة أقوى منك.','الوقعة مش النهاية.','حافظ على وعدك لنفسك.']},
en:{app:'Prime',home:'Home',track:'Check-in',goals:'Goals',set:'Settings',left:'days left',day:'days',week:'weeks',month:'months',year:'years',hour:'hours',min:'minutes',sec:'seconds',
and:'&',until:'until',passed:'of the journey passed',today:'Today',done:'Done',slip:'Slipped',shield:'Shield',streak:'Current streak',best:'Best streak',total:'Days completed',
shields:'Shields',shieldHelp:'Every 7 completed days earns a shield (max 3). A shield protects your streak on a hard day.',note:'Note for today',energy:'Your energy today',clear:'Clear this day',
saved:'Saved',great:'Nice! Another day in your prime 🔥',back:'It happens. Start again right now 💪',noShield:'No shields available yet',pillars:'Prime pillars',pillarsHelp:'Small habits you do every day',add:'Add',newHabit:'New habit or goal',
badges:'Milestones',urge:'🆘 Weak moment? Tap here',breathe:'Breathe with the circle: in as it grows, out as it shrinks',why:'Why I started',whyPh:'Write the reason that keeps you going',capsule:'Letter to the future',capsulePh:'Write yourself a letter that opens on the final day',locked:'Locked until',save:'Save',close:"I'm stronger than this",ok:'Close',
share:'📤 Share my progress',shareBtn:'Share',download:'Download image',shareTitle:'I completed',shareSub:'days in my prime',
goalName:'Journey name',start:'Start date',target:'End date',color:'Colors',custom:'Pick your own two colors',mode:'Mode',dark:'Dark',light:'Light',shape:'Day shape',squares:'Squares',circles:'Circles',
backup:'Backup',export:'Export',import:'Import',reset:'Erase all data',confirm:'Are you sure? All data will be erased',badDate:'End date must be after the start date',badFile:'Invalid file',noStore:'Your browser blocked saving',finished:'You reached the end 🎉',
defName:'Back to my prime',defHabits:['Sleep early','Exercise','Less social media'],
quotes:['One day at a time.','Consistency beats perfection.','Yesterday was a lesson; today is a chance.','A small step beats standing still.','You are building a stronger you.','A slip is not the end.','Keep the promise you made yourself.']}
};
const PALETTES=[['#8b5cf6','#ec4899'],['#06b6d4','#3b82f6'],['#10b981','#84cc16'],['#f97316','#facc15'],['#ef4444','#f97316'],['#14b8a6','#8b5cf6'],['#f472b6','#fb923c'],['#64748b','#0ea5e9']];
const KEY='prime-v1', $=s=>document.querySelector(s);

// Dates are stored as local YYYY-MM-DD; math is done in UTC so DST never shifts a day.
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const utc=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const fromUtc=t=>new Date(t).toISOString().slice(0,10);
const addDays=(s,n)=>fromUtc(utc(s)+n*864e5);
const diff=(a,b)=>Math.round((utc(b)-utc(a))/864e5);
const addMonths=(s,n)=>{const [y,m,d]=s.split('-').map(Number);const last=new Date(Date.UTC(y,m-1+n+1,0)).getUTCDate();return fromUtc(Date.UTC(y,m-1+n,Math.min(d,last)))};
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(utc(s))&&fromUtc(utc(s))===s&&s>='2000'&&s<'2101';
function breakdown(a,b){
  if(b<=a)return{d:0,w:0,wd:0,m:0,md:0,y:0,ym:0};
  const d=diff(a,b);let m=0;while(addMonths(a,m+1)<=b)m++;
  return{d,w:Math.floor(d/7),wd:d%7,m,md:diff(addMonths(a,m),b),y:Math.floor(m/12),ym:m%12};
}

function defaults(){
  const lang=(navigator.language||'ar').startsWith('en')?'en':'ar';
  return{lang,mode:'dark',shape:'squares',colors:[...PALETTES[0]],start:iso(new Date()),target:'2029-02-01',name:'',days:{},habits:T[lang].defHabits.map((n,i)=>({id:'h'+i,n})),why:'',capsule:''};
}
// Rebuilds state field by field so a damaged or foreign backup can't break the app.
function clean(raw){
  const s=defaults();if(!raw||typeof raw!=='object')return s;
  if(raw.lang==='ar'||raw.lang==='en')s.lang=raw.lang;
  if(raw.mode==='light'||raw.mode==='dark')s.mode=raw.mode;
  if(raw.shape==='circles'||raw.shape==='squares')s.shape=raw.shape;
  if(Array.isArray(raw.colors)&&raw.colors.length===2&&raw.colors.every(c=>/^#[0-9a-f]{6}$/i.test(c)))s.colors=[...raw.colors];
  if(validDate(raw.start)&&validDate(raw.target)&&raw.target>raw.start){s.start=raw.start;s.target=raw.target}
  for(const k of ['name','why','capsule'])if(typeof raw[k]==='string')s[k]=raw[k].slice(0,2000);
  if(Array.isArray(raw.habits))s.habits=raw.habits.filter(h=>h&&/^\w+$/.test(h.id)&&typeof h.n==='string').map(h=>({id:h.id,n:h.n.slice(0,60)}));
  for(const [k,v] of Object.entries(raw.days||{})){
    if(!validDate(k)||!v||typeof v!=='object')continue;
    s.days[k]={st:['w','x','s'].includes(v.st)?v.st:'',note:typeof v.note==='string'?v.note.slice(0,500):'',e:[1,2,3,4,5].includes(v.e)?v.e:0,h:Array.isArray(v.h)?v.h.filter(x=>typeof x==='string'):[]};
  }
  return s;
}
let S;try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=defaults()}
let tab='home', picked=iso(new Date()), lastToday=picked;
const t=k=>T[S.lang][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(t('noStore'))}}
const rec=d=>S.days[d]||(S.days[d]={st:'',note:'',e:0,h:[]});

function stats(){
  const today=iso(new Date());let total=0,used=0,run=0,best=0,streak=0;
  const keys=Object.keys(S.days).filter(k=>k>=S.start&&k<=today&&k<=S.target).sort();
  if(keys.length)for(let d=keys[0];d<=today&&d<=S.target;d=addDays(d,1)){
    const st=S.days[d]?.st;
    if(st==='w'){total++;run++}else if(st==='s'){used++}else if(st==='x'||d!==today)run=0;
    best=Math.max(best,run);streak=run;
  }
  return{total,used,streak,best,shields:Math.max(0,Math.min(3,Math.floor(total/7)-used))};
}

function toast(m){const el=$('#toast');el.textContent=m;el.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>el.hidden=true,2600)}
const tile=(v,l,id)=>`<div class="tile"><b ${id?`id="${id}"`:''}>${v}</b><span>${l}</span></div>`;
const fmtDate=(s,o={day:'numeric',month:'long',year:'numeric'})=>new Intl.DateTimeFormat(S.lang==='ar'?'ar-EG-u-nu-latn':'en-GB',{...o,timeZone:'UTC'}).format(utc(s));
const jname=()=>S.name||t('defName');
const btn=(act,label,cls='',v='')=>`<button class="btn ${cls}" data-act="${act}" data-v="${v}">${label}</button>`;

const views={
home(){
  const now=iso(new Date()),from=now<S.start?S.start:now,b=breakdown(from,S.target),all=diff(S.start,S.target);
  const p=Math.max(0,Math.min(100,diff(S.start,now)/all*100)),s=stats(),a=t('and');
  return`<div class="card center"><h2>${esc(jname())}</h2>
  <div class="ring" style="--p:${p}"><div><span class="big">${b.d}</span><span>${t('left')}</span></div></div>
  <div class="mut">${b.d?`${t('until')} ${fmtDate(S.target)}`:t('finished')}<br>${p.toFixed(1)}% ${t('passed')}</div></div>
  <div class="card"><div class="tiles">${tile(b.w,t('week'))}${tile(b.m,t('month'))}${tile(b.y,t('year'))}</div>
  <p class="mut center" style="margin:10px 0">${b.w} ${t('week')} ${a} ${b.wd} ${t('day')}<br>${b.m} ${t('month')} ${a} ${b.md} ${t('day')}<br>${b.y} ${t('year')} ${a} ${b.ym} ${t('month')} ${a} ${b.md} ${t('day')}</p>
  <div class="tiles">${tile(0,t('hour'),'ch')}${tile(0,t('min'),'cm')}${tile(0,t('sec'),'cs')}</div></div>
  <div class="card"><div class="tiles">${tile('🔥 '+s.streak,t('streak'))}${tile('🏆 '+s.best,t('best'))}${tile('✅ '+s.total,t('total'))}</div></div>
  <div class="card center">💬 ${t('quotes')[Math.abs(diff('2026-01-01',now))%t('quotes').length]}${S.why?`<p class="mut">${t('why')}: ${esc(S.why)}</p>`:''}</div>
  ${btn('urge',t('urge'),'ghost')}${btn('share',t('share'))}`;
},
track(){
  const now=iso(new Date()),max=now<S.target?now:addDays(S.target,-1);
  if(picked>max)picked=max;if(picked<S.start)picked=S.start;
  const r=S.days[picked]||{st:'',note:'',e:0},s=stats(),open=picked<=now;
  const st=(v,l)=>btn('status',l,(r.st===v?'sel':'ghost'),v);
  let html=`<div class="card"><h2>${picked===now?t('today')+' · ':''}${fmtDate(picked,{weekday:'long',day:'numeric',month:'long'})}</h2>`;
  if(open)html+=`<div class="row">${st('w','✅ '+t('done'))}${st('s','🛡️ '+t('shield'))}${st('x','❌ '+t('slip'))}</div>
  <label>${t('energy')}</label><div class="row">${['😴','😕','😐','🙂','⚡'].map((x,i)=>btn('energy',x,r.e===i+1?'sel':'ghost',i+1)).join('')}</div>
  <label>${t('note')}</label><textarea id="note" rows="2" maxlength="500">${esc(r.note)}</textarea>
  ${r.st?btn('status',t('clear'),'ghost',''):''}`;
  html+=`<p class="mut">🛡️ ${t('shields')}: ${s.shields}. ${t('shieldHelp')}</p></div><div class="card ${S.shape}">
  <div class="legend"><span><i style="background:var(--a)"></i>${t('done')}</span><span><i style="background:var(--sh)"></i>${t('shield')}</span><span><i style="background:var(--bad)"></i>${t('slip')}</span></div>`;
  let month='';
  for(let d=S.start;d<=S.target;d=addDays(d,1)){
    if(d.slice(0,7)!==month){if(month)html+='</div>';month=d.slice(0,7);html+=`<h2 style="margin-top:12px">${fmtDate(d,{month:'long',year:'numeric'})}</h2><div class="grid">`}
    const goal=d===S.target;
    html+=`<button class="cell ${S.days[d]?.st||''} ${d===now?'today':''} ${goal?'goal':''}" data-act="pick" data-v="${d}" aria-label="${d}" ${d>now||goal?'disabled':''}>${goal?'🏁':+d.slice(8)}</button>`;
  }
  return html+'</div></div>';
},
goals(){
  const now=iso(new Date()),done=S.days[now]?.h||[],s=stats(),locked=now<S.target;
  return`<div class="card"><h2>${t('pillars')} · ${S.habits.filter(h=>done.includes(h.id)).length}/${S.habits.length}</h2><p class="mut">${t('pillarsHelp')}</p>
  ${S.habits.map(h=>`<div class="item"><button class="box ${done.includes(h.id)?'on':''}" data-act="habit" data-v="${h.id}" aria-label="${esc(h.n)}" aria-pressed="${done.includes(h.id)}">${done.includes(h.id)?'✓':''}</button><span class="name">${esc(h.n)}</span><button data-act="delHabit" data-v="${h.id}" aria-label="delete">🗑️</button></div>`).join('')}
  <div class="row" style="margin-top:10px"><input type="text" id="newHabit" maxlength="60" placeholder="${t('newHabit')}" style="flex:3">${btn('addHabit',t('add'))}</div></div>
  <div class="card"><h2>${t('badges')}</h2><div class="badges">${[[1,'🌱'],[3,'✨'],[7,'🔥'],[14,'⚔️'],[30,'🥉'],[60,'🥈'],[90,'🥇'],[180,'💎'],[270,'🚀'],[365,'👑'],[500,'🦅'],[730,'🏆']].map(([n,i])=>`<div class="badge ${s.best>=n?'on':''}"><b>${i}</b>${n} ${t('day')}</div>`).join('')}</div></div>
  <div class="card"><h2>${t('why')}</h2><textarea id="why" rows="3" maxlength="2000" placeholder="${t('whyPh')}">${esc(S.why)}</textarea></div>
  <div class="card"><h2>${locked?'🔒':'💌'} ${t('capsule')}</h2>${locked&&S.capsule?`<p class="mut">${t('locked')} ${fmtDate(S.target)}</p>`:`<textarea id="capsule" rows="4" maxlength="2000" placeholder="${t('capsulePh')}">${esc(S.capsule)}</textarea>${btn('seal',t('save'))}`}</div>`;
},
set(){
  const seg=(k,opts)=>`<label>${t(k)}</label><div class="row">${opts.map(o=>btn(k,t(o),S[k]===o?'sel':'ghost',o)).join('')}</div>`;
  return`<div class="card"><label>${t('goalName')}</label><input type="text" id="name" maxlength="60" value="${esc(jname())}">
  <label>${t('start')}</label><input type="date" id="start" value="${S.start}"><label>${t('target')}</label><input type="date" id="target" value="${S.target}">${btn('dates',t('save'))}</div>
  <div class="card"><h2>${t('color')}</h2><div class="badges">${PALETTES.map((p,i)=>`<button class="sw ${p.join()===S.colors.join()?'sel':''}" style="background:linear-gradient(135deg,${p})" data-act="palette" data-v="${i}" aria-label="${t('color')} ${i+1}"></button>`).join('')}</div>
  <label>${t('custom')}</label><div class="row"><input type="color" id="c0" value="${S.colors[0]}"><input type="color" id="c1" value="${S.colors[1]}"></div>
  ${seg('mode',['dark','light'])}${seg('shape',['squares','circles'])}</div>
  <div class="card"><h2>${t('backup')}</h2><div class="row">${btn('export',t('export'),'ghost')}${btn('import',t('import'),'ghost')}</div>${btn('reset',t('reset'),'ghost')}</div>`;
}
};

function theme(){
  const r=document.documentElement;r.lang=S.lang;r.dir=S.lang==='ar'?'rtl':'ltr';r.dataset.mode=S.mode;
  r.style.setProperty('--a',S.colors[0]);r.style.setProperty('--b',S.colors[1]);
  $('meta[name=theme-color]').content=S.mode==='dark'?'#12101c':'#f7f5ff';
}
function render(){
  theme();$('#title').textContent=t('app');$('#langBtn').textContent=S.lang==='ar'?'English':'العربية';
  $('#nav').innerHTML=[['home','🏠'],['track','📅'],['goals','🎯'],['set','⚙️']].map(([k,i])=>`<button class="${tab===k?'on':''}" data-act="tab" data-v="${k}"><b>${i}</b>${t(k)}</button>`).join('');
  $('#view').innerHTML=views[tab]();tick();
}
function tick(){
  const today=iso(new Date());
  if(today!==lastToday){if(picked===lastToday)picked=today;lastToday=today;render();return}
  if(!$('#ch'))return;
  const [y,m,d]=S.target.split('-').map(Number);let s=Math.max(0,Math.floor((new Date(y,m-1,d)-Date.now())/1000));
  $('#ch').textContent=Math.floor(s/3600).toLocaleString('en');$('#cm').textContent=Math.floor(s/60)%60;$('#cs').textContent=s%60;
}

function modal(html){$('#modal').innerHTML=`<div class="card center">${html}</div>`;$('#modal').hidden=false}
function shareCanvas(){
  const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d'),s=stats(),f='system-ui, "Noto Sans Arabic", sans-serif';
  const g=x.createLinearGradient(0,0,1080,1080);g.addColorStop(0,S.colors[0]);g.addColorStop(1,S.colors[1]);x.fillStyle=g;x.fillRect(0,0,1080,1080);
  x.fillStyle='rgba(10,8,22,.55)';x.beginPath();x.roundRect?x.roundRect(70,70,940,940,60):x.rect(70,70,940,940);x.fill();
  x.fillStyle='#fff';x.textAlign='center';x.direction=S.lang==='ar'?'rtl':'ltr';
  const line=(txt,y,size,w=700)=>{x.font=`${w} ${size}px ${f}`;x.fillText(txt,540,y,860)};
  line(jname(),200,52);line(t('shareTitle'),330,60,500);line(String(s.total),620,300,900);line(t('shareSub'),730,66);
  line(`🔥 ${t('streak')}: ${s.streak}   🏆 ${t('best')}: ${s.best}`,850,40,500);line(`⏳ ${breakdown(iso(new Date()),S.target).d} ${t('left')}`,930,40,500);
  return c;
}
const blobOf=c=>new Promise(r=>c.toBlob(r,'image/png'));
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
let shareBlob;

const acts={
  tab:v=>{tab=v;if(v==='track')picked=iso(new Date());scrollTo(0,0)},
  lang:()=>{const old=S.lang;S.lang=old==='ar'?'en':'ar';S.habits.forEach(h=>{const i=T[old].defHabits.indexOf(h.n);if(i>=0)h.n=T[S.lang].defHabits[i]})},
  pick:v=>{picked=v;scrollTo({top:0,behavior:'smooth'})},
  status:v=>{
    const r=rec(picked);
    if(v==='s'&&r.st!=='s'&&stats().shields<1){toast(t('noShield'));return}
    r.st=v;if(v)toast(t(v==='w'?'great':v==='x'?'back':'saved'));
    if(v==='w')navigator.vibrate?.(60);
  },
  energy:v=>{rec(picked).e=+v},
  habit:v=>{const r=rec(iso(new Date()));r.h=r.h.includes(v)?r.h.filter(x=>x!==v):[...r.h,v]},
  addHabit:()=>{const n=$('#newHabit').value.trim();if(n)S.habits.push({id:'h'+Date.now(),n})},
  delHabit:v=>{S.habits=S.habits.filter(h=>h.id!==v)},
  seal:()=>{S.capsule=$('#capsule').value.trim();toast(t('saved'))},
  dates:()=>{
    const a=$('#start').value,b=$('#target').value;
    if(!validDate(a)||!validDate(b)||b<=a){toast(t('badDate'));return false}
    S.start=a;S.target=b;const n=$('#name').value.trim();S.name=n===T.ar.defName||n===T.en.defName?'':n;toast(t('saved'));
  },
  palette:v=>{S.colors=[...PALETTES[v]]},
  mode:v=>{S.mode=v},
  shape:v=>{S.shape=v},
  urge:()=>{modal(`<h2>${t('breathe')}</h2><div class="breath"></div>${S.why?`<p>${t('why')}: <b>${esc(S.why)}</b></p><br>`:''}${btn('close',t('close'))}`);return false},
  close:()=>{$('#modal').hidden=true;return false},
  share:()=>{
    const c=shareCanvas();modal('');const box=$('#modal .card');box.appendChild(c);
    box.insertAdjacentHTML('beforeend',btn('doShare',t('shareBtn'))+btn('saveImg',t('download'),'ghost')+btn('close',t('ok'),'ghost'));
    shareBlob=null;blobOf(c).then(b=>shareBlob=b);return false;
  },
  doShare:()=>{
    if(!shareBlob)return false;
    const file=new File([shareBlob],'prime.png',{type:'image/png'}),text=`${t('shareTitle')} ${stats().total} ${t('shareSub')}`;
    if(navigator.canShare?.({files:[file]}))navigator.share({files:[file],text}).catch(e=>{if(e.name!=='AbortError')download(shareBlob,'prime.png')});
    else download(shareBlob,'prime.png');
    return false;
  },
  saveImg:()=>{if(shareBlob)download(shareBlob,'prime.png');return false},
  export:()=>{download(new Blob([JSON.stringify(S)],{type:'application/json'}),`prime-backup-${iso(new Date())}.json`);return false},
  import:()=>{$('#importFile').click();return false},
  reset:()=>{if(!confirm(t('confirm')))return false;const l=S.lang;S=defaults();S.lang=l;S.habits=T[l].defHabits.map((n,i)=>({id:'h'+i,n}))}
};
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
  if(acts[el.dataset.act](el.dataset.v)===false)return;
  if(el.dataset.act!=='tab')save();
  render();
});
// Text fields save while typing, without re-rendering (so focus is kept).
document.addEventListener('input',e=>{
  const {id,value}=e.target;
  if(id==='note'){rec(picked).note=value;save()}
  if(id==='why'){S.why=value;save()}
});
document.addEventListener('change',e=>{
  const {id,value}=e.target;
  if(id==='c0'||id==='c1'){S.colors[+id[1]]=value;save();theme()}
});
$('#importFile').addEventListener('change',async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const d=JSON.parse(await f.text());if(!d||typeof d.days!=='object'||!validDate(d.start))throw 0;S=clean(d);save();render();toast(t('saved'))}
  catch(err){toast(t('badFile'))}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
save();render();setInterval(tick,1000);
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
