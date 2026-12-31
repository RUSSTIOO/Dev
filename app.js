
const CON=[[1972,'TeleBox',1],[1977,'VectorOne',2],[1983,'Famiko 8',5],[1989,'Pocket Brick',7],[1994,'DiscStation',12],[2000,'DiscStation 2',22],[2006,'MotionBox',30],[2013,'Core Four',42],[2017,'FlipPad',55],[2020,'Ultra Five',70],[2028,'HoloDeck',100]];
const ENG=[['Raw code',1972,0,1],['Sprite Kit',1977,3000,2],['Tile Engine',1983,15000,3],['Poly 3D',1993,80000,5],['Shader Pro',2001,400000,7],['Open World',2011,1500000,10],['Neural Engine',2022,6000000,14]];
const GEN=['Sports','Platformer','Shooter','Racing','RPG','Horror','Sandbox'];
const KEY='devempire';
let S={y:1972,m:0,cash:2000,eng:0,staff:0,games:[],job:null,own:null,earned:0,riv:[['Nova Soft',3000],['Blockwork',1500],['Iron Pixel',800]],trend:'Sports'};
try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&v.games)S=v}catch(e){}
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=n=>'$'+(Math.abs(n)>=1e6?(n/1e6).toFixed(1)+'M':Math.round(n).toLocaleString());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rnd=a=>a[Math.random()*a.length|0];
const cons=()=>CON.filter(c=>c[0]<=S.y).slice(-3).reverse().concat(S.own?[[0,S.own.name,S.own.share]]:[]);
let open=null,toastT;
function toast(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>$('toast').style.display='none',5000)}

const scene=new THREE.Scene();scene.background=new THREE.Color('#1a1446');
const cam=new THREE.PerspectiveCamera(55,1,.1,200);
const R=new THREE.WebGLRenderer({antialias:true});document.body.prepend(R.domElement);
const size=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};onresize=size;size();
scene.add(new THREE.HemisphereLight('#fff','#556',1));
function box(w,h,d,c,x,y,z,p=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m}
const floor=box(26,1,26,'#d9a566',0,-.5,0);
box(26,4,.5,'#6d7fd1',0,2,-13);box(.5,4,26,'#5b6cc0',-13,2,0);
[[0,-7,'#ff6b6b'],[-8,-4,'#8b5cf6'],[8,-4,'#ffb020'],[-8,6,'#14b8a6']].forEach(([x,z,c])=>{box(3.4,1.2,1.8,c,x,.6,z);box(1.6,1.1,.2,'#1b2440',x,1.8,z-.4);box(1.4,.9,.05,'#7df9ff',x,1.8,z-.28)});
function guy(shirt){const g=new THREE.Group();box(.9,1.1,.5,shirt,0,1.35,0,g);box(.7,.7,.7,'#ffd29d',0,2.3,0,g);box(.12,.12,.02,'#000',-.15,2.38,.36,g);box(.12,.12,.02,'#000',.15,2.38,.36,g);g.legs=[-.23,.23].map(x=>box(.38,.8,.45,'#2b3a67',x,.4,0,g));scene.add(g);return g}
const me=guy('#2f80ff');me.position.set(0,0,-5);box(2,.9,1,'#8b5a2b',0,.45,-3.9);
const team=[];function syncTeam(){while(team.length<S.staff){const i=team.length,g=guy(rnd(['#e33','#3b3','#fa0','#a3e']));g.position.set(-4.5+(i%4)*3,0,i<4?5:9);box(2,.9,1,'#8b5a2b',g.position.x,.45,g.position.z+1.1);team.push(g)}}
let shelf=0;function syncShelf(){const n=CON.filter(c=>c[0]<=S.y).length;while(shelf<n){box(1.2,.5,.9,`hsl(${shelf*47},70%,55%)`,-10+shelf*1.9,2.6,-12.3);shelf++}}

function hud(){$('hud').innerHTML=`${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][S.m]} ${S.y} · ${fmt(S.cash)}<br><small>${ENG[S.eng][0]} · Team ${S.staff+1} · Hot genre: ${S.trend}</small>`;
$('bar').innerHTML=S.job?`Making ${esc(S.job.name)}<progress max="${S.job.need}" value="${S.job.done}"></progress>`:'Tap Make to start a game.'}
function close(){open=null;$('panel').style.display='none'}
function show(k){open=k;const p=$('panel');p.style.display='block';let h='';
if(k==='make'){if(S.job)h='<p>Your team is busy on a game.</p>';else h=`<b>New game</b><input id="gn" maxlength="24" placeholder="Game name"><select id="sq"><option value="">Brand new series</option>${S.games.map((g,i)=>g.last?`<option value="${i}">Sequel to ${esc(g.name)} (${g.score}/10)</option>`:'').join('')}</select><select id="ge">${GEN.map(g=>`<option>${g}</option>`)}</select><p>Release on (each extra console adds 50% to the cost)</p><div class="chips" id="cons">${cons().map((c,i)=>`<label><input type="checkbox" value="${i}" ${i?'':'checked'}>${esc(c[1])}</label>`).join('')}</div><button id="go"></button>`}
if(k==='eng')h='<b>Engines</b>'+ENG.map((e,i)=>i<=S.eng?`<p>✅ ${e[0]}</p>`:`<button data-e="${i}" ${S.y<e[1]||S.cash<e[2]?'disabled':''}>${e[0]} · ${S.y<e[1]?'arrives '+e[1]:fmt(e[2])}</button>`).join('');
if(k==='hire'){const c=1500*(S.staff+1)**3;h=`<b>Team ${S.staff}/8</b><p>Staff make games faster and better, but want pay every month.</p><button id="hr" ${S.staff>7||S.cash<c?'disabled':''}>Hire a developer (${fmt(c)})</button>`}
if(k==='lab')h=S.own?`<b>${esc(S.own.name)}</b><p>Popularity ${Math.round(S.own.share)}. Good games on it make it grow.</p>`:`<b>Your own console</b><p>Costs $2M and needs a team of 4 or more.</p><input id="cn" maxlength="16" placeholder="Console name"><button id="bc" ${S.cash<2e6||S.staff<3?'disabled':''}>Build it</button>`;
if(k==='rank')h='<b>Studio charts</b>'+S.riv.concat([['YOU',S.earned]]).sort((a,b)=>b[1]-a[1]).map((r,i)=>`<p>${i+1}. ${r[0]}: ${fmt(r[1])}</p>`).join('')+'<b>Your games</b>'+(S.games.map(g=>`<p>${esc(g.name)} (${g.year}): ${g.score}/10, ${fmt(g.money)}</p>`).reverse().join('')||'<p>None yet.</p>');
p.innerHTML=h+'<button id="x">Close</button>';
$('x').onclick=close;
const price=()=>{const n=p.querySelectorAll('#cons :checked').length;$('go').textContent=n?`Start on ${n} console${n>1?'s':''} (${fmt(cost()*(.5+n/2))})`:'Pick a console';$('go').disabled=!n};
if($('go')){price();p.querySelectorAll('#cons input').forEach(c=>c.onchange=price)}
if($('go'))$('go').onclick=start;
if($('hr'))$('hr').onclick=()=>{S.cash-=1500*(S.staff+1)**3;S.staff++;syncTeam();save();show(k);hud()};
if($('bc'))$('bc').onclick=()=>{S.own={name:$('cn').value.trim()||'MyBox',share:8};S.cash-=2e6;save();close();toast('Your console is out!')};
p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const i=+b.dataset.e;S.cash-=ENG[i][2];S.eng=i;save();show(k);hud()})}
const cost=()=>Math.round(500*ENG[S.eng][3]**2);
function start(){const cs=[...$('panel').querySelectorAll('#cons :checked')].map(x=>cons()[+x.value]),price=cost()*(.5+cs.length/2);if(S.cash<price){if(cs.length>1)return toast(`You need ${fmt(price)} for ${cs.length} consoles. Pick fewer.`);S.cash=price;toast('A publisher covered your costs.')}const q=$('sq').value,old=q===''?null:S.games[+q];
let name=$('gn').value.trim();if(old)name=name||`${old.series} ${old.part+1}`;name=name||'Untitled';
S.cash-=price;S.job={name,series:old?old.series:name,part:old?old.part+1:1,prev:old?+q:null,genre:$('ge').value,cons:cs,done:0,need:Math.max(2,Math.round(3+ENG[S.eng][3]/2-S.staff/2))};save();close();hud()}
function ship(){const j=S.job,best=ENG.filter(e=>e[1]<=S.y).pop()[3],old=j.prev===null?null:S.games[j.prev];
let sc=3+4*ENG[S.eng][3]/best+S.staff*.25+Math.random()*2.5+(j.genre===S.trend?1:0)+(old?(old.score-6)*.3:0);
sc=Math.max(1,Math.min(10,Math.round(sc)));const rival=rnd(S.riv),rs=4+Math.random()*6|0;
let money=Math.round(sc**3*(j.cons||[j.con]).map(c=>c[2]).sort((a,b)=>b-a).reduce((t,v,i)=>t+v*(i?.6:1),0)*(12+ENG[S.eng][3]**2*3)*(1+S.staff*.2)*(old?1+old.score/15:1)*(rs>sc?.7:1));
if(old)old.last=false;
S.games.push({name:j.name,series:j.series,part:j.part,score:sc,money,year:S.y,last:true});S.cash+=money;S.earned+=money;
if(S.own&&(j.cons||[j.con]).some(c=>c[0]===0))S.own.share=Math.min(100,Math.max(3,S.own.share+(sc-6)*4));
S.job=null;toast(`${j.name}: ${sc}/10, earned ${fmt(money)}. ${rival[0]} scored ${rs}/10${rs>sc?' and stole sales':''}.`)}
function tickMonth(){S.m++;if(S.m>11){S.m=0;S.y++;S.trend=rnd(GEN);const c=CON.find(c=>c[0]===S.y);if(c)toast(`New console: ${c[1]} is out!`);S.riv.forEach(r=>r[1]+=Math.round((600+r[1]*.4)*Math.random()));syncShelf()}
S.cash-=S.staff*(100+ENG[S.eng][3]**2*60);
if(S.own){const n=Math.round(S.own.share*800);S.cash+=n;S.earned+=n}
if(S.job&&++S.job.done>=S.job.need)ship();month();
if(!S.job&&S.cash<cost()){S.cash=cost();toast('A publisher bailed you out. Make a hit!')}
save();hud()}

$('nav').innerHTML=[['make','🎮','Make'],['eng','⚙️','Engines'],['hire','🧑‍💻','Team'],['lab','🕹️','Console'],['rank','🏆','Charts']].map(([k,i,n])=>`<button data-k="${k}"><b>${i}</b>${n}</button>`).join('');
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.k));
for(const k of ['games','sched','up','log','year','news'])if(Array.isArray(S[k]))S[k]=S[k].filter(Boolean);
syncTeam();syncShelf();hud();
toast('1972. The first home console is out. Make your first game.');
let t=0;(function loop(){requestAnimationFrame(loop);t+=.2;
team.forEach((g,i)=>g.position.y=S.job?Math.abs(Math.sin(t+i))*.1:0);
const a=Math.sin(t*.02)*.35;cam.position.set(Math.sin(a)*36,26,Math.cos(a)*36);cam.lookAt(0,0,0);R.render(scene,cam)})();


/* Original embedded script block */


const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
S.sched=S.sched||[];S.year=S.year||[];S.awards=S.awards||[];S.fans=S.fans||0;
const now=()=>(S.y-1972)*12+S.m, date=t=>MN[t%12]+' '+(1972+Math.floor(t/12));
const FEST={5:'Summer Play Fest',7:'Cologne Game Expo'};
const FOCUS={Sports:'Gameplay',Platformer:'Gameplay',Shooter:'Graphics',Racing:'Graphics',RPG:'Story',Horror:'Story',Sandbox:'Gameplay'};
ship=()=>{const j=S.job,best=ENG.filter(e=>e[1]<=S.y).pop()[3],old=j.prev===null?null:S.games[j.prev];
let sc=2.5+4*ENG[S.eng][3]/best+S.staff*.25+Math.random()*2.5+(j.focus===FOCUS[j.genre]?1:0)+(old?(old.score-6)*.3:0)+Math.min(.8,Math.max(0,(j.rel||0)-now())*.2);
j.score=Math.max(1,Math.min(10,Math.round(sc)));if(old)old.last=false;
j.rel=Math.max(j.rel||0,now()+1);S.sched.push(j);S.job=null;toast(`${j.name} is finished. It launches ${date(j.rel)}.`)};
function release(j){const old=j.prev===null?null:S.games[j.prev],sc=j.score,h=j.hype||0;
const share=(j.cons||[]).map(c=>c[2]).sort((a,b)=>b-a).reduce((t,v,i)=>t+v*(i?.6:1),0);
const total=Math.round(sc**3*share*(12+ENG[S.eng][3]**2*3)*(1+S.staff*.2)*(1+(sc<7?-h*.1:h*.25))*(1+Math.min(1,S.fans/1e6))*(j.genre===S.trend?1.3:1)*(old?1+old.score/15:1));
const price=S.y<1990?30:S.y<2005?50:S.y<2020?60:70;
S.games.push({name:j.name,series:j.series,part:j.part,genre:j.genre,score:sc,total,money:0,hist:[],price,year:S.y,date:date(now()),on:(j.cons||[]).map(c=>c[1]),last:true,awards:[]});
S.fans+=Math.max(0,sc-5)*Math.round(total/price/40);
if(S.own&&(j.cons||[]).some(c=>c[0]===0))S.own.share=Math.min(100,Math.max(3,S.own.share+(sc-6)*4));
toast(`Out now: ${j.name}. Critics give it ${sc}/10${sc<7&&h?' and fans say it was overhyped':''}.`)}
function awards(){const pool=S.year.concat(S.games.filter(g=>g.year===S.y&&g.genre).map(g=>({name:g.name,studio:'YOU',genre:g.genre,score:g.score,g}))).map(x=>({...x,v:x.score+Math.random()}));
if(!pool.length)return;pool.sort((a,b)=>b.v-a.v);const res=[];
const give=(t,w)=>{res.push([t,w.name,w.studio]);if(w.g){w.g.awards.push(t);S.fans+=t==='Game of the Year'?100000:20000;w.g.total=Math.round(w.g.total*1.15)}};
give('Game of the Year',pool[0]);GEN.forEach(n=>{const w=pool.find(x=>x.genre===n);if(w)give('Best '+n,w)});
S.awards.push({y:S.y,res});show('cal')}
function month(){
sweep();
S.games.forEach(g=>{if(g.hist&&g.hist.length<6){const n=Math.round(g.total*[.45,.22,.13,.09,.06,.05][g.hist.length]);g.hist.push(n);g.money+=n;S.cash+=n;S.earned+=n}});

if(S.m===0)S.year=[]}
const baseShow=show;
show=k=>{baseShow(['games','cal'].includes(k)?'x':k);const p=$('panel');
if(k==='make'&&$('go')){$('go').insertAdjacentHTML('beforebegin',`<p>Main focus</p><select id="fo"><option>Gameplay</option><option>Graphics</option><option>Story</option></select><p>Release date</p><select id="rd"><option value="0">As soon as it's ready</option><option value="3">3 months later (extra polish)</option><option value="nov">Next holiday season (November)</option></select><p>Marketing</p><select id="mk"><option value="0">None</option><option value="1">Trailer (${fmt(cost())})</option><option value="3">Big campaign (${fmt(cost()*3)})</option></select>`);
const go=$('go').onclick;$('go').onclick=()=>{const f=$('fo').value,r=$('rd').value,m=+$('mk').value;go();const j=S.job;if(!j)return;j.focus=f;
let t=now()+j.need;if(r==='3')t+=3;if(r==='nov')t+=(10-t%12+12)%12;j.rel=t;
const spend=Math.min(Math.max(0,S.cash),m*cost());S.cash-=spend;j.hype=spend?(m>1?2:1):0;save();hud()}}
if(k!=='games'&&k!=='cal')return;
let h='';
if(k==='games')h=`<h3>My games</h3><p>${Math.round(S.fans).toLocaleString()} fans</p>`+(S.games.slice().reverse().map(g=>`<details style="background:#433695;border-radius:12px;padding:10px;margin:6px 0"><summary>${esc(g.name)} · ${g.score}/10 ${g.awards&&g.awards.length?'🏆':''}</summary><p>Released ${g.date||g.year}${g.genre?', '+g.genre:''}<br>${g.on?'On '+g.on.map(esc).join(', ')+'<br>':''}Revenue ${fmt(g.money)}${g.price?`<br>${Math.round(g.money/g.price).toLocaleString()} copies at $${g.price}`:''}<br>${(g.awards||[]).join(', ')}</p><div style="display:flex;gap:4px;align-items:flex-end;height:60px">${(g.hist||[]).map(v=>`<div style="flex:1;background:#7df9ff;height:${100*v/Math.max(...g.hist)}%"></div>`).join('')}</div><small>Sales by month since launch</small></details>`).join('')||'<p>No releases yet.</p>');
else{const up=S.sched.concat(S.job?[S.job]:[]),a=S.awards[S.awards.length-1],next=CON.find(c=>c[0]>S.y);
h=`<h3>Calendar, ${date(now())}</h3>`+(up.map((j,i)=>`<p>🚀 ${esc(j.name)}: ${date(Math.max(j.rel||0,now()+1))}</p>${FEST[S.m]&&S.d===SD[S.m]&&j.shown!==now()?`<button data-s="${i}">Show it at ${FEST[S.m]} (${fmt(cost())})</button>`:''}`).join('')||'<p>Nothing scheduled.</p>')+`<p>🎪 Summer Play Fest: June<br>🌍 Cologne Game Expo: August<br>🏆 Pixel Awards: December${next?`<br>🕹️ ${next[1]} launches ${next[0]}`:''}</p><h3>Rival releases this year</h3>`+(S.year.map(x=>`<p>${x.studio}: ${x.name} (${x.genre}) ${x.score}/10</p>`).join('')||'<p>None yet.</p>')+(a?`<h3>Pixel Awards ${a.y}</h3>`+a.res.map(r=>`<p>${r[0]}: <b>${esc(r[1])}</b> (${r[2]})</p>`).join(''):'')}
p.innerHTML=h+'<button id="x">Close</button>';$('x').onclick=close;
p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(S.cash<cost())return toast('Not enough money');const j=S.sched.concat(S.job?[S.job]:[])[+b.dataset.s];S.cash-=cost();j.hype=(j.hype||0)+1;j.shown=now();toast(`The crowd saw ${j.name}. Hype is up!`);save();hud();show('cal')})};
$('nav').innerHTML=[['make','🎮','Make'],['games','📊','Games'],['cal','📅','Calendar'],['eng','⚙️','Engines'],['hire','🧑‍💻','Team'],['lab','🕹️','Console'],['rank','🏆','Charts']].map(([k,i,n])=>`<button data-k="${k}"><b>${i}</b>${n}</button>`).join('');
$('nav').style.gridTemplateColumns='repeat(4,1fr)';
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.k));


/* Original embedded script block */


S.up=S.up||[];S.news=S.news||[];S.pop=S.pop||Object.fromEntries(GEN.map(g=>[g,30+Math.random()*50]));
const news=t=>{S.news.unshift(date(now())+': '+t);S.news.length=Math.min(S.news.length,25)};
const SAY={good:['Instant classic, I cannot stop playing.','Best thing I bought all year!','The sequel talk starts NOW.','My whole school is playing this.'],mid:['Fun, but it needed more time.','Good ideas, rough edges.','Wait for a discount.','Decent weekend game.'],bad:['I want a refund.','Who tested this?','The trailer lied to us.','My save file vanished. Twice.']};
const pick3=a=>a.slice().sort(()=>Math.random()-.5).slice(0,3);
const baseRelease=release;
release=j=>{baseRelease(j);const g=S.games[S.games.length-1];g.fb=pick3(SAY[g.score>=8?'good':g.score>=6?'mid':'bad']);
const clash=S.up.find(r=>r.rel===now()&&r.genre===g.genre);if(clash){g.total=Math.round(g.total*.85);g.fb.push(`Launching next to ${clash.name} was a bold move.`)}
news(`${g.name} is out (${g.score}/10). “${g.fb[0]}”`)};
const baseMonth=month;
month=()=>{
S.riv.forEach(r=>{if(Math.random()<.22){const x={name:rnd(['Star','Iron','Neon','Shadow','Turbo','Crystal','Pixel','Dragon'])+' '+rnd(['Quest','Legends','Drift','Realm','Strike','Cup','Island','Zero']),studio:r[0],genre:rnd(GEN),rel:now()+2+(Math.random()*14|0),day:1+(Math.random()*28|0),hype:1+(Math.random()*5|0)};S.up.push(x);news(`${x.studio} announced ${x.name}, a ${x.genre} game for ${date(x.rel)}.`)}});
GEN.forEach(g=>S.pop[g]=Math.max(10,Math.min(100,S.pop[g]+Math.random()*12-6)));
S.trend=GEN.reduce((a,b)=>S.pop[b]>S.pop[a]?b:a);
const c=CON.find(c=>c[0]===S.y);if(c&&S.m===0)news(`${c[1]} console launches this year.`);
if(S.y===1983&&S.m===5)news('The video game market is crashing. Shops are slashing prices.');
const live=S.games.filter(g=>g.hist&&g.score>=7);if(live.length&&Math.random()<.03){const g=rnd(live),n=Math.round(g.total*.2);S.cash+=n;S.earned+=n;g.money+=n;news(`${g.name} went viral! Extra ${fmt(n)}.`);toast(`${g.name} went viral!`)}
baseMonth()};
const prevShow=show;
show=k=>{prevShow(k==='news'?'x':k);const p=$('panel');
if(k==='games')p.querySelectorAll('details').forEach((d,i)=>{const g=S.games[S.games.length-1-i];if(g.fb)d.insertAdjacentHTML('beforeend','<p>Fan reactions</p>'+g.fb.map(f=>`<p>💬 ${esc(f)}</p>`).join(''))});
if(k!=='news')return;
const sch=S.up.map(x=>[x.rel,`${x.name} (${x.genre}) by ${x.studio}`]).concat(S.sched.map(j=>[j.rel,`⭐ ${esc(j.name)} (${j.genre}) by YOU`])).sort((a,b)=>a[0]-b[0]);
p.innerHTML='<h3>Trending genres</h3>'+GEN.slice().sort((a,b)=>S.pop[b]-S.pop[a]).map(g=>`${g}<progress max="100" value="${S.pop[g]}"></progress>`).join('')+'<h3>Release schedule</h3>'+(sch.map(x=>`<p>${date(x[0])}: ${x[1]}</p>`).join('')||'<p>Nothing announced yet.</p>')+'<h3>Industry news</h3>'+(S.news.map(n=>`<p>${esc(n)}</p>`).join('')||'<p>Quiet for now.</p>')+'<button id="x">Close</button>';$('x').onclick=close};
$('nav').insertAdjacentHTML('beforeend','<button data-k="news"><b>📰</b>News</button>');
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.k));


/* Original embedded script block */


let speed=1,acc=0,off=0;S.d=S.d||1;
const dim=()=>new Date(S.y,S.m+1,0).getDate(), std=()=>S.y<1990?30:S.y<2005?50:S.y<2020?60:70;
const prevHud=hud;hud=()=>{prevHud();$('hud').innerHTML=S.d+' '+$('hud').innerHTML};
function spd(){$('spd').innerHTML=[['⏸',0],['▶ 1x',1],['⏩ 3x',3],['⏭ 10x',10]].map(([t,v])=>`<button data-v="${v}" class="${v===speed?'on':''}">${t}</button>`).join('');$('spd').querySelectorAll('button').forEach(b=>b.onclick=()=>{speed=+b.dataset.v;spd()})}
setInterval(()=>{if(open&&open!=='stage'&&$('panel').style.display==='none')open=null;if(open||!speed)return;acc+=speed;let moved=false;while(acc>=12&&!open){acc-=12;moved=true;try{if(++S.d>dim()){S.d=1;tickMonth()}dayTick()}catch(e){toast('Game error: '+e.message+' '+String(e.stack).split('\n').slice(0,2).join(' '))}}if(moved)hud()},100);
const cover=(c,n)=>`<span class="cv" style="background:${c[0]}"><span>${esc(n)}</span><b>${c[1]}</b><span>DEV EMPIRE</span></span>`;
const DX=['Soundtrack','Art book','Bonus skins','Season pass'],CE=['Statue','Steelbook','Map poster','Art book','Soundtrack'];
const ed=(id,t,items,mult)=>`<details class="ed" id="${id}"><summary><input type="checkbox" class="on" style="width:auto"> ${t}</summary><div class="chips">${items.map(i=>`<label><input type="checkbox" class="it" value="${i}">${i}</label>`).join('')}</div>Price $<input type="number" class="pr" value="${Math.round(std()*mult)}"></details>`;
function mini(j){open='mini';const p=$('panel');p.style.display='block';let left=20,pts=0;
p.innerHTML=`<h3>Build ${esc(j.name)}</h3><p>Tap 💡 ideas and 🐛 bugs. Avoid 💥 crashes.</p><p id="ms"></p><div class="mg">${'<button></button>'.repeat(9)}</div>`;
const cells=[...p.querySelectorAll('.mg button')];
cells.forEach(b=>b.onclick=()=>{if(!b.textContent)return;pts+=b.textContent==='💥'?-2:1;b.textContent='';$('ms').textContent=`Quality points: ${pts}. Time: ${Math.ceil(left*.7)}`});
const iv=setInterval(()=>{cells.forEach(c=>c.textContent='');if(left--<=0){clearInterval(iv);j.bonus=Math.max(-1,Math.min(1.5,pts/10-.3));save();close();toast(`Build done with ${pts} quality points.`);return}
rnd(cells).textContent=rnd(['💡','🐛','🐛','💥']);rnd(cells).textContent=rnd(['💡','🐛'])},700)}
const sShip=ship;ship=()=>{const j=S.job;sShip();j.score=Math.max(1,Math.min(10,Math.round(j.score+(j.bonus||0))))};
const sRel=release;release=j=>{sRel(j);const g=S.games[S.games.length-1],base=std(),price=j.price||base,r=price/base,sc=g.score;
const units=r>1?Math.max(.1,1-(r-1)*(sc>=8?.6:1.3)):1+(1-r)*.8;let mult=r*units;g.eds=[];
(j.eds||[]).forEach(e=>{const n=e.items.length,fair=price+n*price*(e.big?.35:.15),take=Math.min(e.big?.08:.25,n*(e.big?.018:.05))*sc/10*(e.price>fair?.25:1);
mult+=units*take*Math.max(-r,(e.price-price-(e.big?n*price*.15:0))/base);g.eds.push(`${e.big?"Collector's":'Deluxe'} $${e.price}: ${e.items.join(', ')||'no extras'} (${Math.round(g.total*units*take/base).toLocaleString()} sold)`)});
g.total=Math.max(0,Math.round(g.total*mult));g.price=price;g.cover=j.cover};
const sShow=show;show=k=>{sShow(k);const p=$('panel');
if(k==='make'&&$('go')){$('go').insertAdjacentHTML('beforebegin',`<p>Box cover</p><div id="pv"></div><input type="color" id="cc" value="#e8456b"><select id="ci">${['🐉','🚀','⚽','🏎️','👻','🗡️','🌍','🤖'].map(i=>`<option>${i}</option>`)}</select><p>Price $ (standard in ${S.y}: $${std()})</p><input type="number" id="pc" value="${std()}">${ed('dx','Deluxe edition',DX,1.3)}${ed('ce',"Collector's edition",CE,2.5)}`);
const pv=()=>$('pv').innerHTML=cover([$('cc').value,$('ci').value],$('gn').value||'Untitled');['cc','ci','gn'].forEach(i=>$(i).oninput=pv);pv();
const go=$('go').onclick;$('go').onclick=()=>{const c=[$('cc').value,$('ci').value],price=Math.max(1,+$('pc').value||std());
const eds=['dx','ce'].map(id=>$(id)).filter(d=>d.querySelector('.on').checked).map(d=>({big:d.id==='ce',price:+d.querySelector('.pr').value||price,items:[...d.querySelectorAll('.it:checked')].map(x=>x.value)}));
const before=S.job;go();const j=S.job;if(!j||j===before)return;Object.assign(j,{cover:c,price,eds});save();mini(j)}}
if(k==='games')p.querySelectorAll('details').forEach((d,i)=>{const g=S.games[S.games.length-1-i];if(g.cover)d.querySelector('summary').insertAdjacentHTML('afterbegin',cover(g.cover,g.name));
(g.eds||[]).forEach(e=>d.insertAdjacentHTML('beforeend',`<p>📦 ${esc(e)}</p>`));
if(g.total&&!g.dlc){const b=document.createElement('button'),c=cost()*2;b.textContent=`Release DLC (${fmt(c)})`;b.onclick=()=>{if(S.cash<c)return toast('Not enough money');const n=Math.round(g.total*g.score/40);S.cash+=n-c;S.earned+=n;g.money+=n;g.dlc=1;save();hud();toast(`DLC earned ${fmt(n)}.`);show('games')};d.append(b)}});
};
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{off=0;show(b.dataset.k)});
spd();hud();


/* Original embedded script block */


const SD={5:10,7:24};S.log=S.log||[];
if(S.riv.length<5&&!S.riv.some(r=>r[0]==='Moonbyte')&&!(S.bought||[]).length)S.riv.push(['Moonbyte',500],['Red Lantern',2000]);
const comp=(t,g)=>S.up.concat(S.log).filter(x=>x.rel===t).reduce((a,x)=>a+(x.hype||2)*(x.genre===g?2:1),0);
const risk=(t,g)=>{const c=comp(t,g);return c<3?'🟢 clear':c<8?'🟡 busy':'🔴 risky'};
const due=x=>x.rel<now()||(x.rel===now()&&(x.day||1)<=S.d);
function sweep(){S.up=S.up.filter(x=>{if(!due(x))return true;const sc=Math.round(5+Math.random()*5);S.year.push({...x,score:sc});S.log.unshift({...x,score:sc});S.log.length=Math.min(S.log.length,60);news(`${x.name} by ${x.studio} released: ${sc}/10.`);return false});
S.sched=S.sched.filter(j=>{if(!due(j))return true;release(j);return false})}
const EV=[['A streamer wants early access to your next game.','Send a key',()=>{const j=S.sched[0]||S.job;if(j){j.hype=(j.hype||0)+1;return j.name+' is getting hype.'}return 'You had nothing to show. Awkward.'}],
['A publisher offers quick cash if you give up some fans.','Take the deal',()=>{const n=cost()*4;S.cash+=n;S.fans=Math.round(S.fans*.85);return `You got ${fmt(n)}.`}],
['Your team wants a party after all the hard work.','Throw it',()=>{S.cash-=cost();if(S.job)S.job.bonus=(S.job.bonus||0)+.5;return 'Morale is up.'}]];
function dayTick(){sweep();if(FEST[S.m]&&S.d===SD[S.m])fest();if(S.m===11&&S.d===10)awards();
if(!open&&S.d===15&&Math.random()<.12){const e=rnd(EV),p=$('panel');open='ev';p.style.display='block';p.innerHTML=`<h3>Surprise!</h3><p>${e[0]}</p><button id="ya">${e[1]}</button><button id="x">No thanks</button>`;$('x').onclick=close;$('ya').onclick=()=>{toast(e[2]());close();save();hud()}}}
const r4=release;release=j=>{const c=comp(now(),j.genre);r4(j);const g=S.games[S.games.length-1];g.date=S.d+' '+g.date;if(c>2){g.total=Math.round(g.total*Math.max(.6,1-c*.025));g.fb.push('So many big games this month, I nearly missed this one.')}};
const s4=show;show=k=>{s4(k==='studios'?'x':k);const p=$('panel');
if(k==='make'&&$('go')){const rd=$('rd');rd.previousElementSibling.style.display=rd.style.display='none';
const t0=now()+Math.max(2,Math.round(3+ENG[S.eng][3]/2-S.staff/2));
rd.insertAdjacentHTML('afterend',`<p>Pick your release date</p><select id="dm">${Array.from({length:24},(_,i)=>`<option value="${t0+i}"></option>`).join('')}</select><input type="number" id="dd" min="1" max="28" value="15" aria-label="Day of the month">`);
const lab=()=>[...$('dm').options].forEach(o=>o.textContent=`${date(+o.value)} · ${risk(+o.value,$('ge').value)}`);lab();$('ge').onchange=lab;
const go=$('go').onclick;$('go').onclick=()=>{const t=+$('dm').value,d=Math.max(1,Math.min(28,Math.round(+$('dd').value)||15)),before=S.job;go();const j=S.job;if(j&&j!==before){j.rel=t;j.day=d;save()}}}
if(k==='cal'){const t=now()+off,y=1972+Math.floor(t/12),m=t%12,first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
const ev=S.sched.filter(x=>x.rel===t).map(x=>[x.day||1,'🚀','Your game: '+x.name]).concat(S.up.concat(S.log).filter(x=>x.rel===t).map(x=>[x.day||1,'🔥',`${x.name} by ${x.studio}, ${x.genre}, hype ${x.hype||2}/5`]));
if(SD[m])ev.push([SD[m],'🎪',FEST[m]]);if(m===11)ev.push([10,'🏆','Pixel Awards']);ev.sort((a,b)=>a[0]-b[0]);
p.insertAdjacentHTML('afterbegin',`<div style="display:flex;gap:6px"><button id="pm">◀</button><button id="nm">▶</button></div><h3>${MN[m]} ${y} · ${risk(t)}</h3><div class="cg">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span>${d}</span>`).join('')}${'<span></span>'.repeat(first)}${Array.from({length:n},(_,i)=>`<div class="${!off&&i+1===S.d?'today':''}">${i+1}<br>${ev.filter(e=>e[0]===i+1).map(e=>e[1]).join('')}</div>`).join('')}</div>`+ev.map(e=>`<p>${e[0]} ${MN[m]}: ${e[1]} ${esc(e[2])}</p>`).join(''));
$('pm').onclick=()=>{off=Math.max(-now(),off-1);show('cal')};$('nm').onclick=()=>{off++;show('cal')}}
if(k==='studios'){p.innerHTML='<h3>Other studios</h3>'+S.riv.map(r=>{const up=S.up.filter(x=>x.studio===r[0]),old=S.log.filter(x=>x.studio===r[0]);return `<details style="background:#433695;border-radius:12px;padding:10px;margin:6px 0"><summary>${r[0]} (${up.length} coming, ${old.length} out)</summary>${up.map(x=>`<p>⏳ ${x.name}, ${x.genre}, ${x.day||1} ${date(x.rel)}</p>`).join('')}${old.map(x=>`<p>✅ ${x.name}, ${x.genre}, ${x.score}/10, ${date(x.rel)}</p>`).join('')}</details>`}).join('')+'<button id="x">Close</button>';$('x').onclick=close}};
$('nav').insertAdjacentHTML('beforeend','<button data-k="studios"><b>🏢</b>Studios</button>');
$('nav').style.gridTemplateColumns='repeat(5,1fr)';
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{off=0;show(b.dataset.k)});


/* Original embedded script block */


S.rev=S.rev||[];
const hue=s=>`hsl(${[...s].reduce((a,c)=>a+c.charCodeAt(0),0)*37%360},65%,45%)`;
function stage(title,slides){open='stage';const e=$('st');e.style.display='flex';let i=0;
const draw=()=>{const s=slides[i];e.innerHTML=`<i style="left:5%"></i><i style="right:5%;animation-delay:-2s"></i><h2>${title}</h2><div id="scr">${s.h}</div><div id="crowd">🙌🧑📸🧑‍🦱🤩👩📱🙌</div>${s.act?`<button id="act">${s.act[0]}</button>`:''}<button id="nx">${i<slides.length-1?'Next':'Leave the show'}</button>`;
$('nx').onclick=()=>{if(++i<slides.length)return draw();e.style.display='none';open=null;save();hud()};if(s.act)$('act').onclick=()=>{s.act[1]();$('act').remove()}};draw()}
function fest(){const sl=[{h:`<h2>Welcome to ${FEST[S.m]} ${S.y}!</h2><p>The lights are down. The whole industry is watching.</p>`}];
const c=CON.find(c=>c[0]>S.y&&c[0]-S.y<=3&&!S.rev.includes(c[1]));
if(c&&S.m===5){S.rev.push(c[1]);news(`${c[1]} was revealed. Launch: ${c[0]}.`);sl.push({h:`<p>World premiere</p><div class="box" style="background:${hue(c[1])}"></div><h2>${c[1]}</h2><p>Coming ${c[0]}</p>`})}
S.up.slice().sort((a,b)=>(b.hype||2)-(a.hype||2)).slice(0,3).forEach(x=>sl.push({h:`<p>${x.studio} presents</p>${cover([hue(x.name),'🎬'],x.name)}<p>${x.genre}, ${x.day||1} ${date(x.rel)}<br>Hype ${'🔥'.repeat(x.hype||2)}</p>`}));
S.sched.concat(S.job?[S.job]:[]).forEach(j=>sl.push({h:`<p>Your game</p>${cover(j.cover||[hue(j.name),'🎮'],j.name)}<p>${j.genre}${j.rel?', '+(j.day||1)+' '+date(j.rel):''}</p>`,act:j.shown===now()?null:[`Play your trailer (${fmt(cost())})`,()=>{if(S.cash<cost())return toast('Not enough money');S.cash-=cost();j.hype=(j.hype||0)+1;j.shown=now();toast('The crowd goes wild!')}]}));
stage(`🎪 ${FEST[S.m]}`,sl)}
const a0=awards;awards=()=>{const n=S.awards.length;a0();if(S.awards.length===n)return;close();const a=S.awards[n];
stage(`🏆 Pixel Awards ${a.y}`,a.res.slice(1).concat([a.res[0]]).map(r=>({h:`<p>${r[0]}</p><div style="font-size:3rem">${r[2]==='YOU'?'🎉':'🏆'}</div><h2>${esc(r[1])}</h2><p>${r[2]==='YOU'?'That is your studio!':r[2]}</p>`})))};


/* Original embedded script block */


S.own2=S.own2||{};S.goals=S.goals||{};
const ITEMS=[['coffee','☕ Coffee bar','Better reviews',5000,'#7a4a2a',-11,-9,1,1.8],['arcade','🕹️ Arcade corner','More fans per release',40000,'#e8456b',11,-9,1.2,3],['garden','🌿 Indoor garden','Better reviews',150000,'#2fa84f',-11,10,2,1.5],['server','🖥️ Server room','Better reviews',600000,'#333a55',11,10,2,3.5],['statue','🗿 Golden statue','Double fans per release',3000000,'#e5b800',0,11,1.2,3]];
const PRO=[['design','🧠 Star designer','+0.6 review',20000],['art','🎨 Art director','+0.4 review',50000],['code','💻 Lead programmer','Games finish 1 month sooner',80000],['pr','📣 Marketing boss','Free hype on every launch',120000]];
const GOALS=[['First release',()=>S.games.length>=1,1000],['A 9/10 game',()=>S.games.some(g=>g.score>=9),20000],['Finish a trilogy',()=>S.games.some(g=>g.part>=3),50000],['10 games out',()=>S.games.length>=10,100000],['100,000 fans',()=>S.fans>=1e5,200000],['Win Game of the Year',()=>S.awards.some(a=>a.res[0][2]==='YOU'),500000],['Launch your own console',()=>!!S.own,1000000],['Earn $100M',()=>S.earned>=1e8,5000000]];
const has=k=>S.own2[k];
function deco(i){const[,,,,c,x,z,w,h]=i;box(w,h,w,c,x,h/2,z);box(w*.6,.3,w*.6,'#fff',x,h+.15,z)}
ITEMS.filter(i=>has(i[0])).forEach(deco);
const u1=ship;ship=()=>{const j=S.job;u1();const b=['coffee','garden','server'].filter(has).length*.25+(has('design')?.6:0)+(has('art')?.4:0);j.score=Math.min(10,Math.round(j.score+b));if(has('pr'))j.hype=(j.hype||0)+1};
const u2=release;release=j=>{const f=S.fans;u2(j);S.fans+=(S.fans-f)*((has('arcade')?.3:0)+(has('statue')?1:0))};
const u3=tickMonth;tickMonth=()=>{if(S.job&&has('code')&&!S.job.fast){S.job.fast=1;S.job.done++}u3();GOALS.forEach(([n,ok,r])=>{if(!S.goals[n]&&ok()){S.goals[n]=1;S.cash+=r;toast(`🎯 Goal done: ${n}. +${fmt(r)}`)}})};
function skip(){if(open)return;const n=S.games.length+S.awards.length;for(let i=0;i<400&&!open&&n===S.games.length+S.awards.length;i++){if(++S.d>dim()){S.d=1;tickMonth()}dayTick();if(!S.job&&!S.sched.length&&S.d===1)break}hud()}
const s5=show;show=k=>{if(open==='mini'||open==='ev')return toast('Finish this first.');s5(k==='hq'?'x':k);const p=$('panel');
if(k==='games')p.querySelectorAll('details:not(.ed)').forEach((d,i)=>{const g=S.games[S.games.length-1-i];if(!g||!g.total||g.rm||S.y-g.year<5)return;const b=document.createElement('button'),c=cost()*4;b.textContent=`Remaster it (${fmt(c)})`;b.onclick=()=>{if(S.cash<c)return toast('Not enough money');const n=Math.round(g.total*g.score/25);S.cash+=n-c;S.earned+=n;g.money+=n;g.rm=1;news(`${g.name} Remastered is out.`);toast(`The remaster earned ${fmt(n)}.`);save();hud();show('games')};d.append(b)});
if(k!=='hq')return;
const row=(i,id,desc,price)=>has(id)?`<p>✅ ${i}</p>`:`<button data-b="${id}" data-p="${price}" ${S.cash<price?'disabled':''}>${i} · ${fmt(price)}<br><small>${desc}</small></button>`;
p.innerHTML='<h3>Office upgrades</h3>'+ITEMS.map(i=>row(i[1],i[0],i[2],i[3])).join('')+'<h3>Specialists</h3>'+PRO.map(i=>row(i[1],i[0],i[2],i[3])).join('')+'<h3>Goals</h3>'+GOALS.map(g=>`<p>${S.goals[g[0]]?'✅':'⬜'} ${g[0]} (${fmt(g[2])})</p>`).join('')+'<button id="rs">Start over</button><button id="x">Close</button>';
$('x').onclick=close;let sure=0;$('rs').onclick=()=>{if(!sure++)return $('rs').textContent='Tap again to erase everything';try{localStorage.removeItem(KEY)}catch(e){}S.games=null;location.reload()};
p.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const id=b.dataset.b;S.cash-=+b.dataset.p;S.own2[id]=1;const it=ITEMS.find(i=>i[0]===id);if(it)deco(it);save();hud();show('hq')})};
$('nav').insertAdjacentHTML('beforeend','<button data-k="hq"><b>🏠</b>HQ</button>');
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{off=0;show(b.dataset.k)});
const sp=spd;spd=()=>{sp();$('spd').style.gridTemplateColumns='repeat(5,1fr)';$('spd').insertAdjacentHTML('beforeend','<button id="sk">Skip</button>');$('sk').onclick=skip};spd();


/* Original embedded script block */


S.bought=S.bought||[];S.movie=S.movie||{};
const u4=tickMonth;tickMonth=()=>{u4();S.bought.forEach(b=>{S.cash+=b.pay;S.earned+=b.pay})};
const s6=show;show=k=>{s6(k);const p=$('panel');if(open!==k&&open!=='x')return;
const add=(el,h)=>$('x').insertAdjacentHTML('beforebegin',h);
if(k==='rank'){add(0,'<h3>All-time sales chart</h3>'+S.games.filter(g=>g.money).sort((a,b)=>b.money-a.money).slice(0,10).map((g,i)=>`<p>${i+1}. ${esc(g.name)} · ${fmt(g.money)}</p>`).join(''))}
if(k!=='hq')return;
const pay=cost()*2+1000,series=[...new Set(S.games.filter(g=>g.score>=8&&!S.movie[g.series]).map(g=>g.series))];
add(0,'<h3>Contract work</h3>'+`<button id="cw" ${S.cw===now()?'disabled':''}>Port someone else's game: +${fmt(pay)} (once a month)</button>`
+'<h3>Movie deals</h3>'+(series.map((n,i)=>`<button data-mv="${i}">Sell ${esc(n)} film rights</button>`).join('')||'<p>Score 8/10 or higher to attract Hollywood.</p>')
+'<h3>Buy rival studios</h3>'+S.riv.map((r,i)=>{const c=Math.max(250000,r[1]*3);return `<button data-buy="${i}" ${S.cash<c?'disabled':''}>Buy ${r[0]} for ${fmt(c)}<br><small>Pays you ${fmt(c*.02)} a month</small></button>`}).join('')+S.bought.map(b=>`<p>✅ You own ${b.name}</p>`).join(''));
const done=(m)=>{toast(m);save();hud();show('hq')};
$('cw').onclick=()=>{S.cw=now();S.cash+=pay;done(`Contract done. +${fmt(pay)}`)};
p.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{const n=series[+b.dataset.mv],v=Math.round(S.games.filter(g=>g.series===n).reduce((t,g)=>t+(g.total||0),0)*.4);S.movie[n]=1;S.cash+=v;S.earned+=v;S.fans+=50000;news(`${n} is becoming a film.`);done(`Film rights sold for ${fmt(v)}.`)});
p.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const r=S.riv[+b.dataset.buy],c=Math.max(250000,r[1]*3);S.cash-=c;S.riv.splice(+b.dataset.buy,1);S.up=S.up.filter(x=>x.studio!==r[0]);S.bought.push({name:r[0],pay:Math.round(c*.02)});news(`You bought ${r[0]}.`);done(`${r[0]} is yours.`)})};
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{off=0;show(b.dataset.k)});


/* Original embedded script block */


S.sched.concat(S.job||[]).forEach(j=>{if(j.cons){j.cons=j.cons.filter(Boolean);if(!j.cons.length)j.cons=[CON[0]]}});
['Fighting','Puzzle','Strategy','Simulation','Stealth','Survival'].forEach(g=>{if(!GEN.includes(g))GEN.push(g);S.pop[g]=S.pop[g]||50});
Object.assign(FOCUS,{Fighting:'Gameplay',Puzzle:'Gameplay',Strategy:'Gameplay',Simulation:'Graphics',Stealth:'Story',Survival:'Gameplay'});
const TH=['Fantasy','Space','Zombies','Pirates','Cyberpunk','Wild West','Ninjas','Dinosaurs','High school','Crime','War','Animals','Superheroes','Mythology','Football','Street life'];
const FIT={Sports:['Football','Animals','Street life'],Platformer:['Animals','Fantasy','Pirates'],Shooter:['War','Space','Zombies','Cyberpunk'],Racing:['Street life','Cyberpunk','Crime'],RPG:['Fantasy','Mythology','Space','Pirates'],Horror:['Zombies','High school','Mythology'],Sandbox:['Dinosaurs','Space','Pirates','Animals'],Fighting:['Ninjas','Superheroes','Street life'],Puzzle:['Animals','Space','Mythology'],Strategy:['War','Space','Fantasy'],Simulation:['High school','Animals','Football'],Stealth:['Ninjas','Crime','War'],Survival:['Zombies','Dinosaurs','Wild West']};
const ART=['Pixel art','Cartoon','Anime','Low poly','Realistic'], AUD=['Everyone','Teens','Adults'];
const SIZE={Indie:[.6,-1,.65],Standard:[1,0,1],Blockbuster:[3,4,2.3]};
const FEAT=[['Boss battles',0],['Secret levels',0],['Local co-op',0],['Side quests',1985],['Character creator',1995],['Branching story',1995],['Level editor',1990],['Online multiplayer',2000],['Open world map',2011],['Photo mode',2013],['Crossplay',2018]];
const sel=(id,t,a)=>`<p>${t}</p><select id="${id}">${a.map(v=>`<option>${v}</option>`).join('')}</select>`;
const s7=show;show=k=>{s7(k);if(k!=='make'||!$('go'))return;
$('ge').innerHTML=GEN.map(g=>`<option>${g}</option>`).join('');
$('pv').previousElementSibling.insertAdjacentHTML('beforebegin',sel('th','Theme',TH)+sel('ar','Art style',ART.filter(a=>a!=='Realistic'||S.eng>=3))+sel('au','Audience',AUD)+sel('sz','Game size',Object.keys(SIZE))+'<input id="hero" maxlength="20" placeholder="Main character name">'
+`<p>Features (up to ${S.staff+3} without bugs)</p><div class="chips" id="ft">${FEAT.filter(f=>S.y>=f[1]).map(f=>`<label><input type="checkbox" value="${f[0]}">${f[0]}</label>`).join('')}</div><p id="ex"></p>`);
$('sz').value='Standard';
const extra=()=>Math.round(cost()*(SIZE[$('sz').value][0]-1+$('ft').querySelectorAll(':checked').length*.15));
const up=()=>{const e=extra();$('ex').textContent=e>0?`Extra production cost: ${fmt(e)}`:e<0?`Indie saving: ${fmt(-e)}`:''};
$('sz').onchange=up;$('ft').onchange=up;up();
const go=$('go').onclick;$('go').onclick=()=>{const e=extra(),n=$('panel').querySelectorAll('#cons :checked').length,base=cost()*(.5+n/2);
if(e>0&&S.cash<base+e)return toast(`This build needs ${fmt(base+e)} and you have ${fmt(S.cash)}. Choose a smaller size or fewer features.`);
const genre=$('ge').value,th=$('th').value,art=$('ar').value,au=$('au').value,size=$('sz').value,hero=$('hero').value.trim(),fts=[...$('ft').querySelectorAll(':checked')].map(x=>x.value),before=S.job;
go();const j=S.job;if(!j||j===before)return;S.cash-=e;
const fit=FIT[genre].includes(th),bugs=Math.max(0,fts.length-S.staff-3),notes=[fit?`${th} suits a ${genre} game perfectly.`:`${th} felt odd for a ${genre} game.`];
let x=(fit?.6:-.3)+Math.min(fts.length,S.staff+3)*.12-bugs*.4;
if(bugs)notes.push('Too many features made it buggy.');
if(genre==='Horror'&&au!=='Adults'){x-=.3;notes.push('Horror fans wanted it scarier.')}
let sm=SIZE[size][2]*(au==='Everyone'?1.15:au==='Adults'?.9:1)*(1+fts.length*.04);
if(art==='Pixel art'&&S.y>2005&&size==='Indie'){sm*=1.3;notes.push('The retro pixel look charmed players.')}
if(hero)notes.push(`${hero} is a fan favourite.`);
Object.assign(j,{x,sm,notes,info:`${th} · ${art} · ${au} · ${size}${fts.length?' · '+fts.join(', '):''}`});j.need=Math.max(1,j.need+SIZE[size][1]);save()}};
const u5=ship;ship=()=>{const j=S.job;u5();j.score=Math.max(1,Math.min(10,Math.round(j.score+(j.x||0))))};
const u6=release;release=j=>{u6(j);const g=S.games[S.games.length-1];g.total=Math.round(g.total*(j.sm||1));g.info=j.info;g.notes=j.notes};
const s8=show;show=k=>{s8(k);if(k==='games')$('panel').querySelectorAll('details:not(.ed)').forEach((d,i)=>{const g=S.games[S.games.length-1-i];if(g&&g.info)d.insertAdjacentHTML('beforeend',`<p>${esc(g.info)}</p>`+g.notes.map(n=>`<p>📝 ${esc(n)}</p>`).join(''))})};
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{off=0;show(b.dataset.k)});
