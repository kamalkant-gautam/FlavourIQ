/* Flavour IQ guide kit. Shared by alcohol.html, cocktails.html and cocktail-recipes.html.
   Plain browser JavaScript, no build step, no dependencies. */
(function(){
"use strict";
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---------- small SVG helpers ---------- */
function P(n,x0,x1,y0,y1,dx,dy,t,r,f){let s="";for(let i=0;i<n;i++)s+=`<circle class="mv" cx="${rnd(x0,x1).toFixed(0)}" cy="${rnd(y0,y1).toFixed(0)}" r="${(r*rnd(.7,1.2)).toFixed(1)}" fill="${f}" style="--dx:${dx}px;--dy:${dy}px;--t:${(t*rnd(.8,1.3)).toFixed(1)}s;--d:${(-rnd(0,t)).toFixed(1)}s"/>`;return s}
const Tx=(x,y,s,c,a,z,w)=>`<text x="${x}" y="${y}" font-size="${z||9.5}" font-weight="${w||700}" fill="${c||"#fff"}" text-anchor="${a||"start"}" font-family="Karla,sans-serif">${s}</text>`;
const SVG=(b,h)=>`<svg viewBox="0 0 360 ${h||210}" class="scn" role="img" aria-label="Animated illustration">${b}</svg>`;
const BG='<rect width="360" height="210" fill="#0c1a1f"/>';

/* ---------- 64x64 icons for process scenes (c = main colour) ---------- */
const IC={
grain:c=>`<path d="M32 60V18" stroke="#b9975b" stroke-width="3"/>`+[0,1,2,3].map(i=>`<ellipse cx="24" cy="${22+i*9}" rx="5" ry="8" transform="rotate(-28 24 ${22+i*9})" fill="${c||"#e0b050"}"/><ellipse cx="40" cy="${22+i*9}" rx="5" ry="8" transform="rotate(28 40 ${22+i*9})" fill="${c||"#e0b050"}"/>`).join("")+`<ellipse cx="32" cy="10" rx="4.5" ry="8" fill="${c||"#e0b050"}"/>`,
grape:c=>{let g="";[[22,20],[34,20],[16,31],[28,31],[40,31],[22,42],[34,42],[28,53]].forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="7.5" fill="${c||"#7a3b8f"}" stroke="#0c1a1f" stroke-width="1"/>`);return g+`<path d="M30 12Q30 4 40 4M30 12Q22 6 18 8" stroke="#6bb04a" stroke-width="3" fill="none" stroke-linecap="round"/>`},
apple:c=>`<path d="M32 18C14 8 4 30 12 46C18 58 26 56 32 54C38 56 46 58 52 46C60 30 50 8 32 18Z" fill="${c||"#d4413a"}"/><path d="M32 18Q32 8 38 4" stroke="#7a5230" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="42" cy="10" rx="8" ry="4" transform="rotate(-25 42 10)" fill="#6bb04a"/>`,
honey:c=>`<path d="M14 24H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="${c||"#e8a317"}" stroke="#9fb2b4" stroke-width="2.5"/><rect x="12" y="16" width="40" height="9" rx="3" fill="#b9975b"/><path d="M32 4V14" stroke="#e8a317" stroke-width="4" stroke-linecap="round" class="prs" style="animation-duration:2s"/><circle cx="32" cy="38" r="7" fill="#fff" opacity=".25"/>`,
rice:c=>`<path d="M8 34H56Q54 56 32 58Q10 56 8 34Z" fill="#c9784a"/><path d="M12 34Q32 16 52 34Z" fill="${c||"#f7f4ea"}"/>`+[[24,28],[32,24],[40,28],[30,31],[38,32]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3" ry="1.6" fill="#d8d2c0"/>`).join(""),
hops:c=>`<path d="M32 8V16" stroke="#7a5230" stroke-width="3"/>`+[[32,24,10],[24,32,10],[40,32,10],[32,40,10],[26,46,9],[38,46,9],[32,54,8]].map((p,i)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="7" fill="${c||(i%2?"#8cc152":"#6bb04a")}" stroke="#0c1a1f" stroke-width="1"/>`).join(""),
cane:c=>[14,26,38,50].map((x,i)=>`<rect x="${x-3}" y="${6+i%2*6}" width="7" height="52" rx="3" fill="${c||"#8a9a3c"}"/><path d="M${x-3} ${24+i*3}H${x+4}M${x-3} ${40+i*2}H${x+4}" stroke="#0c1a1f" stroke-width="1.6"/>`).join("")+`<path d="M26 8Q10 0 4 14M38 10Q54 0 60 16" stroke="#6bb04a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
agave:c=>[-50,-28,-8,8,28,50].map(a=>`<path d="M32 58Q${32+a*.4} 30 ${32+a*.7} 8Q${32+a*.15} 32 32 58Z" fill="${c||"#6fa8a0"}" stroke="#0c1a1f" stroke-width="1" transform="rotate(${a/3} 32 58)"/>`).join("")+`<ellipse cx="32" cy="58" rx="9" ry="4" fill="#4a7d76"/>`,
potato:c=>`<ellipse cx="32" cy="34" rx="22" ry="16" transform="rotate(-18 32 34)" fill="${c||"#b98a52"}"/>`+[[22,30],[36,38],[28,42],[42,28]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.8" fill="#7a5a30"/>`).join(""),
berry:c=>[[20,36],[34,32],[28,46],[44,44],[40,22]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${c||"#3f5a9a"}" stroke="#0c1a1f" stroke-width="1"/><path d="M${p[0]-2} ${p[1]-3}l2 -2 2 2" stroke="#9db4e8" fill="none" stroke-width="1.4"/>`).join("")+`<path d="M14 14L26 24M46 8L38 20" stroke="#6bb04a" stroke-width="3" stroke-linecap="round"/>`,
peel:c=>`<circle cx="32" cy="32" r="24" fill="${c||"#f08a24"}"/><circle cx="32" cy="32" r="19" fill="#ffd27a"/>`+[0,45,90,135].map(a=>`<path d="M32 32L32 15" stroke="#f08a24" stroke-width="2" transform="rotate(${a} 32 32)"/><path d="M32 32L32 15" stroke="#f08a24" stroke-width="2" transform="rotate(${a+180} 32 32)"/>`).join(""),
herb:c=>`<path d="M32 60V30" stroke="#4a8a3a" stroke-width="3"/>`+[[22,26,-30],[42,26,30],[20,40,-45],[44,40,45],[32,14,0]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="9" ry="5.5" transform="rotate(${p[2]-0} ${p[0]} ${p[1]})" fill="${c||"#6bb04a"}"/>`).join(""),
coffee:c=>`<ellipse cx="22" cy="32" rx="12" ry="18" transform="rotate(-20 22 32)" fill="${c||"#6b4226"}"/><path d="M14 46Q22 34 28 16" stroke="#3a2412" stroke-width="2.5" fill="none"/><ellipse cx="42" cy="34" rx="12" ry="18" transform="rotate(20 42 34)" fill="#7b5230"/><path d="M50 48Q42 36 36 18" stroke="#3a2412" stroke-width="2.5" fill="none"/>`,
crush:c=>`<rect x="10" y="48" width="44" height="8" rx="2" fill="#7a5a30"/><g class="prs"><rect x="14" y="8" width="36" height="8" rx="2" fill="#9fb2b4"/><rect x="29" y="14" width="6" height="16" fill="#9fb2b4"/><rect x="12" y="28" width="40" height="7" rx="2" fill="#cfd6db"/></g>`+[[20,44],[28,45],[36,44],[44,45]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${c||"#7a3b8f"}"/>`).join(""),
mash:c=>`<path d="M8 22H56V50Q56 58 48 58H16Q8 58 8 50Z" fill="#7a5a30"/><ellipse cx="32" cy="22" rx="24" ry="6" fill="${c||"#c9a050"}"/><g class="spn"><path d="M32 22L44 22M32 22L20 22M32 22L32 28M32 22L32 16" stroke="#e8d9a0" stroke-width="2.5" stroke-linecap="round"/></g>`+P(4,18,46,12,20,0,-10,2.4,1.6,"#fff"),
kettle:c=>`<path d="M10 28H54V50Q54 58 46 58H18Q10 58 10 50Z" fill="#8a97a3"/><ellipse cx="32" cy="28" rx="22" ry="5" fill="${c||"#c9a050"}"/><path d="M54 36H60V46H54" fill="none" stroke="#8a97a3" stroke-width="3"/>`+P(5,16,48,8,24,0,-14,2.2,2,"#fff"),
tank:c=>`<path d="M12 12H52V50Q52 58 44 58H20Q12 58 12 50Z" fill="rgba(255,255,255,.08)" stroke="#9fb2b4" stroke-width="2.5"/><rect x="14" y="26" width="36" height="30" rx="2" fill="${c||"#e0b050"}" opacity=".9"/>`+P(8,18,46,36,52,0,-22,2.2,2.2,"#fff")+`<rect x="26" y="4" width="12" height="8" fill="#9fb2b4"/>`,
pot:c=>`<ellipse cx="22" cy="42" rx="19" ry="16" fill="#c97b3d"/><rect x="10" y="52" width="24" height="6" fill="#8a4f1f"/><path d="M30 28Q36 6 52 8L52 14" fill="none" stroke="#c97b3d" stroke-width="7" stroke-linecap="round"/><rect x="48" y="14" width="10" height="40" rx="3" fill="rgba(255,255,255,.14)" stroke="#9fb2b4" stroke-width="2"/><path d="M53 18v32" class="dsh" stroke="#7fd0ea" stroke-width="2.5"/>`+P(4,20,40,14,22,10,-6,2.4,2,"#fff")+`<path d="M14 62Q22 54 30 62" stroke="#f0592a" stroke-width="3" fill="none" class="flk"/>`,
column:c=>`<rect x="18" y="4" width="22" height="50" rx="3" fill="rgba(255,255,255,.1)" stroke="#9fb2b4" stroke-width="2.5"/>`+[14,24,34,44].map(y=>`<path d="M18 ${y}H40" stroke="#c97b3d" stroke-width="2.5"/>`).join("")+`<path d="M40 8H54V60" fill="none" stroke="#c97b3d" stroke-width="5" stroke-linecap="round"/><rect x="8" y="54" width="30" height="8" rx="2" fill="#8a4f1f"/>`+P(4,22,36,28,50,0,-30,2.2,2,"#fff"),
barrel:c=>`<path d="M12 12Q2 32 12 52H52Q62 32 52 12Z" fill="${c||"#9c6a3a"}" stroke="#4a2f14" stroke-width="2"/><path d="M14 22H50M12 32H52M14 42H50" stroke="#4a2f14" stroke-width="3"/><path d="M16 12V52M26 10V54M38 10V54M48 12V52" stroke="#7a5230" stroke-width="1.4" opacity=".6"/><rect x="28" y="28" width="8" height="8" rx="2" fill="#4a2f14"/>`,
bottle:c=>`<path d="M26 4H38V16Q38 20 42 26Q46 32 46 38V56Q46 60 42 60H22Q18 60 18 56V38Q18 32 22 26Q26 20 26 16Z" fill="${c||"#2f6b4a"}" stroke="#9fb2b4" stroke-width="2"/><rect x="22" y="38" width="20" height="14" rx="2" fill="#fff" opacity=".85"/><rect x="26" y="2" width="12" height="5" rx="1.5" fill="#d4a017"/>`,
glass:c=>`<path d="M16 8H48L44 56Q44 60 40 60H24Q20 60 20 56Z" fill="rgba(255,255,255,.1)" stroke="#9fb2b4" stroke-width="2.5"/><path d="M19 28H45L43 56Q43 58 40 58H24Q21 58 21 56Z" fill="${c||"#e0a030"}"/>`+P(3,24,40,34,50,0,-14,2.4,1.6,"#fff"),
flute:c=>`<path d="M24 4H40L38 40Q38 46 32 46Q26 46 26 40Z" fill="rgba(255,255,255,.1)" stroke="#9fb2b4" stroke-width="2.5"/><path d="M26 14H38L37 40Q37 44 32 44Q27 44 27 40Z" fill="${c||"#f2e6a8"}"/><path d="M32 46V58M22 60H42" stroke="#9fb2b4" stroke-width="2.5"/>`+P(5,29,35,18,40,0,-14,2,1.4,"#fff"),
flame:c=>`<path d="M32 4Q48 24 44 42Q42 56 32 58Q22 56 20 42Q18 30 28 20Q28 30 34 30Q38 22 32 4Z" fill="${c||"#f0592a"}" class="flk"/><path d="M32 30Q40 40 36 52Q32 56 28 52Q26 42 32 30Z" fill="#ffd27a" class="flk"/>`,
clock:c=>`<circle cx="32" cy="32" r="24" fill="rgba(255,255,255,.08)" stroke="#9fb2b4" stroke-width="3"/><path d="M32 16V32" stroke="#f0b33c" stroke-width="3" stroke-linecap="round"/><g class="spn" style="animation-duration:6s"><path d="M32 32L46 32" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><circle cx="32" cy="32" r="3" fill="#f0b33c"/>`,
filter:c=>`<path d="M8 10H56L38 34V54L26 58V34Z" fill="rgba(255,255,255,.1)" stroke="#9fb2b4" stroke-width="2.5"/>`+P(4,26,38,14,30,0,34,1.6,2,c||"#e0a030"),
mix:c=>`<circle cx="32" cy="32" r="22" fill="rgba(255,255,255,.07)" stroke="#9fb2b4" stroke-width="2.5"/><g class="spn"><path d="M32 32Q44 18 52 30M32 32Q20 46 12 34M32 32Q46 44 34 54M32 32Q18 20 30 10" stroke="${c||"#e0a030"}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
sun:c=>`<circle cx="32" cy="32" r="12" fill="${c||"#f7d84a"}"/>`+[0,45,90,135,180,225,270,315].map(a=>`<path d="M32 12V6" stroke="${c||"#f7d84a"}" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 32 32)"/>`).join(""),
fire:c=>`<path d="M8 56H56" stroke="#7a5230" stroke-width="5"/><path d="M14 56Q10 40 22 32Q22 42 30 40Q26 30 36 20Q34 34 44 36Q46 28 50 36Q56 46 50 56Z" fill="${c||"#e8602a"}" class="flk"/>`,
salt:c=>`<rect x="10" y="40" width="44" height="18" rx="3" fill="#cfd6db"/>`+[[18,32],[28,26],[38,34],[46,28],[24,36],[34,22]].map((p,i)=>`<rect x="${p[0]}" y="${p[1]}" width="5" height="5" rx="1" fill="#fff" class="bobx" style="animation-delay:${i*.3}s"/>`).join(""),
cork:c=>`<rect x="14" y="26" width="36" height="22" rx="10" fill="${c||"#d9b98a"}" stroke="#9c7a45" stroke-width="2"/><path d="M22 30V44M32 30V44M42 30V44" stroke="#9c7a45" stroke-width="1.4"/>`,
cask:c=>IC.barrel(c)
};
/* generic scene: stages = [[iconKey,label,colour?],...]  label may use "|" for a second line */
function scene(stages,cap,opts){opts=opts||{};const N=stages.length,pitch=340/N,s=N<=3?1.15:N==4?1:N==5?.86:.74;let b=BG,y=58;
 for(let i=0;i<N-1;i++){const x0=10+pitch*(i+.5)+34*s,x1=10+pitch*(i+1.5)-34*s;b+=`<path class="dsh" d="M${x0.toFixed(0)} ${y+32*s} L${x1.toFixed(0)} ${y+32*s}" stroke="#f0b33c" stroke-width="3"/><path d="M${(x1+1).toFixed(0)} ${y+32*s-5}l7 5-7 5z" fill="#f0b33c"/>`}
 stages.forEach((st,i)=>{const cx=10+pitch*(i+.5),tx=cx-32*s,ty=y;const parts=String(st[1]).split("|");
  b+=`<g transform="translate(${tx.toFixed(1)} ${ty}) scale(${s})"><g class="pls" style="animation-delay:${(i*.45).toFixed(2)}s">${(IC[st[0]]||IC.mix)(st[2])}</g></g>`;
  b+=Tx(cx.toFixed(0),(ty+64*s+18).toFixed(0),esc(parts[0]),"#eaf1ef","middle",N>5?8.5:9.5)+(parts[1]?Tx(cx.toFixed(0),(ty+64*s+30).toFixed(0),esc(parts[1]),"#9fb2b4","middle",N>5?8:9,600):"");
  b+=`<circle cx="${(cx-28*s).toFixed(0)}" cy="${ty-4}" r="8" fill="#f0b33c"/>`+Tx((cx-28*s).toFixed(0),ty-1,i+1,"#14262b","middle",9)});
 if(cap)b+=Tx(180,202,esc(cap),"#9fb2b4","middle",9.5,600);
 return SVG(b)}

/* ---------- glass shapes for the pour animation (viewBox 130 x 175) ---------- */
const ST="#9fb2b4";
const SH={
hi:{p:"M32 14H92L86 156Q86 161 81 161H43Q38 161 38 156Z",y0:14,y1:161},
tu:{p:"M22 40H100L92 156Q92 161 87 161H35Q30 161 30 156Z",y0:40,y1:161},
ro:{p:"M18 74H104L98 154Q98 161 91 161H31Q24 161 24 154Z",y0:74,y1:161},
mug:{p:"M26 38H88V142Q88 161 68 161H46Q26 161 26 142Z",y0:38,y1:161,x:`<path d="M88 56H102Q116 56 116 78Q116 100 102 100H88" fill="none" stroke="${ST}" stroke-width="3"/>`},
cu:{p:"M24 36H92L86 150Q86 161 76 161H40Q30 161 30 150Z",y0:36,y1:161,st:"#c97b3d",x:`<path d="M92 54H104Q118 54 118 76Q118 98 104 98H90" fill="none" stroke="#c97b3d" stroke-width="3.5"/>`},
co:{p:"M10 30H110Q106 92 60 102Q14 92 10 30Z",y0:30,y1:102,x:`<path d="M60 102V150M38 160H82" stroke="${ST}" stroke-width="3" fill="none"/>`},
ma:{p:"M8 28H112L65 98Z",y0:28,y1:98,x:`<path d="M65 98V152M38 160H92" stroke="${ST}" stroke-width="3" fill="none"/>`},
fl:{p:"M46 14H84L80 118Q79 130 65 130Q51 130 50 118Z",y0:14,y1:130,x:`<path d="M65 130V152M42 160H88" stroke="${ST}" stroke-width="3" fill="none"/>`},
wi:{p:"M32 20H98Q104 80 65 98Q26 80 32 20Z",y0:20,y1:98,x:`<path d="M65 98V152M40 160H90" stroke="${ST}" stroke-width="3" fill="none"/>`},
hu:{p:"M42 12H88Q106 56 90 96Q80 116 84 156Q84 161 78 161H52Q46 161 46 156Q50 116 40 96Q24 56 42 12Z",y0:12,y1:161},
ju:{p:"M20 44H110L100 146Q100 152 94 152H36Q30 152 30 146Z",y0:44,y1:152,st:"#cfd6db",x:`<path d="M65 152V160M44 163H86" stroke="#cfd6db" stroke-width="3" fill="none"/>`},
};
const GAR={
lime:(x,y)=>`<g transform="translate(${x} ${y})"><circle r="13" fill="#6bb04a"/><circle r="10" fill="#d8ec9c"/>${[0,60,120].map(a=>`<path d="M0 0V-10" stroke="#fff" stroke-width="1.2" transform="rotate(${a})"/><path d="M0 0V-10" stroke="#fff" stroke-width="1.2" transform="rotate(${a+180})"/>`).join("")}</g>`,
lemon:(x,y)=>GAR.lime(x,y).replace(/#6bb04a/,"#f2c315").replace(/#d8ec9c/,"#fff0a0"),
orange:(x,y)=>GAR.lime(x,y).replace(/#6bb04a/,"#f08a24").replace(/#d8ec9c/,"#ffd27a"),
mint:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0L-4 -12" stroke="#3f8a3a" stroke-width="2"/><ellipse cx="-12" cy="-8" rx="9" ry="5" transform="rotate(-30 -12 -8)" fill="#4cb848"/><ellipse cx="-2" cy="-17" rx="9" ry="5" transform="rotate(-80 -2 -17)" fill="#6bd05a"/><ellipse cx="7" cy="-9" rx="9" ry="5" transform="rotate(25 7 -9)" fill="#3f9a3a"/></g>`,
cherry:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0Q6 -14 14 -20" stroke="#4a8a3a" stroke-width="2" fill="none"/><circle r="8" fill="#b3122f"/><circle cx="-2.5" cy="-2.5" r="2" fill="#fff" opacity=".5"/></g>`,
olive:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-14 8L16 -14" stroke="#cfd6db" stroke-width="2"/><ellipse cx="0" cy="-2" rx="9" ry="6" transform="rotate(-36 0 -2)" fill="#8aa83a"/><circle cx="3" cy="-6" r="2.4" fill="#d8402a"/></g>`,
twist:(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-8 4C6 -2 -6 -14 6 -18C14 -20 14 -8 4 -10" fill="none" stroke="#f08a24" stroke-width="4" stroke-linecap="round"/></g>`,
salt:(x,y,sh)=>`<g fill="#fff" opacity=".95">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${(SH[sh]?.p.match(/M(\d+)/)||[0,20])[1]-4+i*4.2}" y="${y-3}" width="3" height="3" rx=".6"/>`).join("")}</g>`,
none:()=>""
};
function glass(u,key,L,shown,extra,gar){const sh=SH[key],H=sh.y1-sh.y0,cap=L.reduce((a,l)=>a+(l.ice?0:l.ml),0)*1.12||1;let cum=0;const tops=[],a=[],b=[];
 L.forEach((l,i)=>{let yb,yt;if(l.ice){yb=sh.y1;yt=sh.y1-H*.72}else{yb=sh.y1-cum*H/cap;cum+=l.ml;yt=sh.y1-cum*H/cap}tops[i]=yt;
  (l.ice?b:a).push(`<rect class="lr" id="${u}_${i}" x="0" y="${yt.toFixed(1)}" width="130" height="${(yb-yt+.6).toFixed(1)}" fill="${l.ice?`url(#ic${u})`:l.c}"${shown?' style="transform:none"':""}/>`)});
 const g=gar&&GAR[gar]?GAR[gar](gar=="salt"?0:104,sh.y0+(gar=="salt"?0:-2),key):"";
 return{tops,svg:`<svg viewBox="0 0 130 175" aria-label="Glass illustration"><defs><clipPath id="c${u}"><path d="${sh.p}"/></clipPath><pattern id="ic${u}" width="20" height="20" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="16" height="16" rx="3" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-opacity=".6"/></pattern></defs><g clip-path="url(#c${u})">${a.concat(b).join("")}</g><path d="${sh.p}" fill="rgba(255,255,255,.07)" stroke="${sh.st||ST}" stroke-width="3"/>${sh.x||""}${extra||""}${g}</svg>`}}
/* recipe panel: g = {n, shape, gar, L:[{n,t,ml,c,ice,a,u}]} */
function panel(g,k){const L=g.L,r=glass("g"+k,g.shape,L,false,'<rect class="ps" id="p'+k+'" x="62" y="2" width="5" height="0" rx="2" style="opacity:0"/>',g.gar);g.tops=r.tops;
 return `<div class="gp" id="gp${k}"><div><div class="st" id="s${k}"></div><div class="nm" id="n${k}">${esc(g.n)}</div><div class="nx" id="t${k}"></div><div class="am"><b id="a${k}"></b><span id="o${k}"></span></div><div class="bar2"><i id="b${k}"></i></div></div>${r.svg}</div>`}
function anim(g,k){const L=g.L,n=L.length;let st=0;const el=i=>document.getElementById(i);
 function show(i){const l=L[i-1];el("s"+k).textContent="STEP "+i+" OF "+n;el("n"+k).textContent=l.n;el("t"+k).textContent=l.t;
  el("a"+k).textContent=l.a!=null?l.a:l.ml;el("o"+k).textContent=l.u?l.u:"ml  "+(l.ml/30).toFixed(1)+" oz";el("b"+k).style.width=(i/n*100)+"%"}
 function tick(){if(st>=n){st=0;L.forEach((_,i)=>el("g"+k+"_"+i).style.transform="scaleY(0)");el("b"+k).style.width="0";el("s"+k).textContent="RECIPE";el("n"+k).textContent=g.n;el("t"+k).textContent="Watch it build again";el("a"+k).textContent="";el("o"+k).textContent="";return}
  const l=L[st],p=el("p"+k);if(!l.ice){p.setAttribute("fill",l.c);p.setAttribute("height",g.tops[st].toFixed(1));p.style.opacity=1;setTimeout(()=>p.style.opacity=0,800)}
  el("g"+k+"_"+st).style.transform="scaleY(1)";st++;show(st)}
 if(reduce){L.forEach((_,i)=>el("g"+k+"_"+i).style.transform="scaleY(1)");show(n);return}
 let timer;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!timer){tick();timer=setInterval(tick,2100)}else if(!e.isIntersecting&&timer){clearInterval(timer);timer=0}})).observe(el("gp"+k))}

/* ---------- hierarchy tree: root -> branches -> groups (leaves shown as small text) ---------- */
function tree(root){
 const grp=(m,c)=>`<span class="n l" style="--c:${c};width:176px">${esc(m.t)}${m.ch&&m.ch.length?`<small>${m.ch.map(esc).join(" · ")}</small>`:""}</span>`;
 const l1=root.ch.map(n=>`<li><span class="n g" style="--c:${n.c}">${esc(n.t)}${n.s?`<small style="color:#fffc">${esc(n.s)}</small>`:""}</span>${n.ch&&n.ch.length?`<div class="lv">${n.ch.map(m=>grp(m,n.c)).join("")}</div>`:""}</li>`).join("");
 return `<ul><li><span class="n r">${esc(root.t)}</span><ul>${l1}</ul></li></ul>`}

/* ---------- accordion groups with a scene in each card ---------- */
function groups(host,D,sceneOf){
 host.innerHTML=D.map((g,k)=>`<section id="${g.id}" style="--gc:${g.c}"><div class="gn"><i></i><h2>${esc(g.t)}</h2></div><p>${g.intro}</p><div>${g.items.map((a,j)=>`<details class="ac" name="ac${k}"${j?"":" open"}><summary><span class="dot"></span><span>${esc(a.n)}<small>${esc(a.ex)}</small></span></summary><div class="acs">${sceneOf(a)}</div><div class="acb"><div><h4>What is it?</h4><p>${a.what}</p><h4>How is it made?</h4><p>${a.how}</p></div><div><p class="kn"><b>Know:</b> ${a.know}</p><div class="fl">${(a.abv?`<span><i>ABV</i> ${esc(a.abv)}</span>`:"")}${(a.serve?`<span><i>Serve</i> ${esc(a.serve)}</span>`:"")}${(a.glass?`<span><i>Glass</i> ${esc(a.glass)}</span>`:"")}</div></div></div></details>`).join("")}</div></section>`).join("")}

/* ---------- animated bars ---------- */
function bars(host,rows,max){host.innerHTML=rows.map(t=>`<div class="tb"><span>${esc(t[0])}</span><span><i data-w="${Math.max(2,t[1]/max*100).toFixed(1)}" style="${t[3]?"background:linear-gradient(90deg,"+t[3]+"aa,"+t[3]+")":""}"></i></span><b>${esc(t[2])}</b></div>`).join("");
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$$("i",e.target).forEach(i=>i.style.width=i.dataset.w+"%");o.unobserve(e.target)}})).observe(host)}

/* ---------- page behaviours ---------- */
function page(opt){opt=opt||{};
 const R=document.documentElement;try{if(localStorage.t)R.dataset.t=localStorage.t}catch(e){}
 const tg=$("#tg");function lb(){if(tg)tg.textContent=R.dataset.t=="dark"?"Light":"Dark"}lb();
 if(tg)tg.onclick=()=>{R.dataset.t=R.dataset.t=="dark"?"light":"dark";try{localStorage.t=R.dataset.t}catch(e){}lb()};
 const h=$("#hero");if(h&&!reduce)for(let i=0;i<(opt.bubbles||10);i++){const b=document.createElement("i");b.className="bub";const z=8+Math.random()*22;b.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-delay:${Math.random()*8}s;border-color:${opt.bub||"#ffffff66"}`;h.appendChild(b)}
 addEventListener("scroll",()=>{const d=document.documentElement,bar=$("#bar"),top=$("#top");if(bar)bar.style.width=(scrollY/Math.max(1,d.scrollHeight-innerHeight)*100)+"%";if(top)top.classList.toggle("s",scrollY>400)},{passive:true});
 const top=$("#top");if(top)top.onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});
 const m=$("#m"),q=$("#q");if(q&&m)q.onclick=()=>m.classList.add("o");
 const cl=$("#mc");if(cl&&m)cl.onclick=()=>m.classList.remove("o");
 const qf=$("#qf");if(qf)qf.onsubmit=async e=>{e.preventDefault();const b=$("#sb");b.textContent="Sending...";b.disabled=true;const f=new FormData(e.target);f.append("access_key","62a0868a-a733-4151-9a07-df85e49ea0cb");
  try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",body:f});const j=await r.json();if(j.success){alert("Success! Your message has been sent.");e.target.reset();m.classList.remove("o")}else alert("Error: "+j.message)}catch(x){alert("Something went wrong. Please try again.")}b.textContent="Send";b.disabled=false};
 const ge=$("#ge"),gls=$("#gls");if(ge&&gls)ge.onclick=()=>{const o=gls.classList.toggle("o");ge.classList.toggle("x",o);ge.setAttribute("aria-expanded",o);$("span",ge).textContent=o?"Collapse":"Expand"};
 const tl=$$(".tl>div");if(tl.length){const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.15});tl.forEach(x=>io.observe(x))}
 /* real page-view counter: shows what the counter service returns, nothing is invented */
 const vc=$("#vc");if(vc&&opt.key){(async()=>{let v=0;const k="fiq-v-"+opt.key;try{v=+sessionStorage.getItem(k)||0}catch(e){}
  if(!v){try{const r=await fetch("https://abacus.jasoncameron.dev/hit/flavouriq-kkg/"+opt.key);const j=await r.json();v=+j.value||0;try{sessionStorage.setItem(k,v)}catch(e){}}catch(e){}}
  if(v){v+=+((window.FIQ_VIEW_BASE||{})[opt.key])||0;$("b",vc).textContent=v.toLocaleString();vc.hidden=false}})()}
}
window.FIQ={$,$$,rnd,esc,P,Tx,SVG,BG,IC,scene,SH,GAR,glass,panel,anim,tree,groups,bars,page,reduce};
})();
