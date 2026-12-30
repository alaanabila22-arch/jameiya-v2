export function more({F,db,code,user,me,ME,text,verify}){
const el=(t,x,p)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const btn=(x,f,p)=>{const b=el("button",x,p);b.type="button";b.className="xb";b.onclick=f;return b;};
const over=()=>{const o=el("div",null,document.body);o.className="xo";o.dir="rtl";return el("div",null,o);};
const col=k=>F.collection(db,"groups",code,k);
F.setDoc(F.doc(db,"households",code),{name:user.email.split("@")[0],last:Date.now()},{merge:true}).catch(()=>{});
/* الاسم الأول والأخير إجباري */
const ok=n=>/^\p{L}{2,20}(\s+\p{L}{2,20})+$/u.test(n.trim());
F.getDocs(col("people")).then(s=>{const ps=s.docs.map(d=>({...d.data(),id:d.id}));if(ps.some(p=>p.id===me&&ok(p.n||"")))return;
 const b=over(),done=id=>{localStorage.setItem(ME,id);location.reload();};
 el("h2","حساب السكن: "+user.email.split("@")[0],b);el("p","اسمك الشخصي بيحدد مين قام بالعملية",b);
 ps.filter(p=>ok(p.n||"")).forEach(p=>btn(p.n,()=>done(p.id),b));
 const a=el("input",null,b),z=el("input",null,b),m=el("p","",b);a.placeholder="الاسم الأول";z.placeholder="الاسم الأخير";
 btn("متابعة",async()=>{const n=a.value.trim()+" "+z.value.trim();if(!a.value.trim()||!z.value.trim()||!ok(n)){m.textContent="اكتب الاسم الأول والأخير بحروف فقط";return;}
  const old=ps.find(p=>p.id===me),id=old?me:"p"+Date.now();await F.setDoc(F.doc(db,"groups",code,"people",id),{id,n,o:old?old.o||0:Date.now()});done(id);},b);});
/* الأقسام */
const main=document.querySelector("main"),head=el("div");head.id="homeHead";head.style.textAlign="center";
el("h2","الرئيسية",head);const img=el("img",null,head);img.src="./icon-192.png";img.alt="شعار التطبيق";img.width=img.height=104;img.style.borderRadius="24px";
const hi=el("h3","مرحباً",head);const daily=el("p","",head);daily.style.cssText="font-weight:700;font-size:1.05rem;line-height:1.7;color:var(--accent)";main.insertBefore(head,main.querySelector(".nav"));
import("./greetings.js").then(({G})=>{const up=()=>{let [,m,d]=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-").map(Number);if(m===2&&d===29)d=28;const r=G.find(x=>x.m===m&&x.d===d);if(r)daily.textContent=r.t+" "+r.e;};up();setInterval(up,60000);document.addEventListener("visibilitychange",up);});
F.getDocs(col("people")).then(s=>{const p=s.docs.find(d=>d.id===me);hi.textContent="مرحباً "+(p?p.data().n:"");});
const only=(t,keep)=>`body[data-tab=${t}] main>*:not(#net)${keep.map(k=>`:not(${k})`).join("")}{display:none!important}`;
el("style",only("home",["h1","#homeHead",".nav",".hero"])+only("buy",[".nav","#f","#daysec"])+only("pay",[".nav","#accsec"])+only("idea",["#dinner"])+only("set",["details","#curc"])+
"body[data-tab=set] #themeBtn{display:block}body[data-tab=home] main{min-height:calc(100vh - 90px);display:flex;flex-direction:column}body[data-tab=home] .hero{margin-block:auto}body.hv :is(#tot,#share,#np){font-size:0!important}body.hv :is(#tot,#share,#np)::after{content:'••••';font-size:24px}body:not([data-tab=buy]):not([data-tab=set]) #fbar,body:not([data-tab=pay]):not([data-tab=set]) #mbar,body[data-tab=buy] #fbar>:not(#arch),body[data-tab=set] #arch,body[data-tab=set] #wa,body[data-tab=pay] #mbar>:not(#wa),body:not([data-tab=set]):not([data-tab=pay]) #mbar{display:none!important}",document.head);
const nav=el("nav",null,document.body);nav.style.cssText="position:fixed;bottom:0;inset-inline:0;z-index:20;display:flex;justify-content:center;background:var(--surface);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)";
const tb=[["home","الرئيسية"],["buy","المشتريات"],["pay","التسوية"],["idea","الاقتراحات"],["set","الإعدادات"]].map(([k,n])=>{const x=btn(n,()=>go(k),nav);x.style.cssText="flex:1;min-height:52px;font-size:.8rem;border:1px solid var(--accent);border-radius:12px;margin:6px 2px;padding:0";x.dataset.k=k;return x;});
function go(k){document.body.dataset.tab=k;tb.forEach(x=>{const on=x.dataset.k===k;x.style.background=on?"var(--accent)":"var(--surface)";x.style.color=on?"var(--on-accent)":"var(--accent)";x.setAttribute("aria-current",on);x.style.fontWeight=on?"700":"400";});try{localStorage.setItem("jp_tab",k);}catch(e){}scrollTo(0,0);}
go(tb.some(x=>x.dataset.k===localStorage.getItem("jp_tab"))?localStorage.getItem("jp_tab"):"home");
/* العين */
const flip=h=>{document.body.classList.toggle("hv",h);eye.textContent=h?"🙈":"👁";localStorage.setItem("jp_hide",h?"1":"");};
const eye=btn("👁",()=>flip(!document.body.classList.contains("hv")),null);eye.setAttribute("aria-label","إظهار أو إخفاء الملخص");document.querySelector(".hero").prepend(eye);flip(!!localStorage.getItem("jp_hide"));
/* العملة تحت الأشخاص */
const cc=el("div");cc.className="card";cc.id="curc";cc.style.padding="16px";el("h2","العملة",cc);const sl=document.getElementById("cur"),old=sl.closest("label");cc.appendChild(sl);if(old)old.remove();document.getElementById("peopled").after(cc);
/* الشرح */
const tour=()=>{const b=over();el("h2","جولة سريعة",b);["الرئيسية: ملخص الشهر","المشتريات: الإضافة والأرشيف","التسوية: حساب كل شخص","الاقتراحات: أكلة اليوم والتصويت","الإعدادات: الأشخاص والعملة والمظهر"].forEach(t=>el("p",t,b));const end=()=>{localStorage.setItem("jp_tour","1");b.parentElement.remove();};btn("ابدأ",end,b);btn("تخطي",end,b);};
if(!localStorage.getItem("jp_tour"))tour();
const bar=el("div",null,document.body);bar.style.textAlign="center";bar.id="mbar";
btn("معاينة ومشاركة واتساب",()=>{const b=over(),t=el("textarea",null,b);t.value=text();t.rows=14;t.style.width="100%";
 btn("فتح واتساب",()=>window.open("https://wa.me/?text="+encodeURIComponent(t.value),"_blank","noopener"),b);btn("إغلاق",()=>b.parentElement.remove(),b);},bar).id="wa";
btn("اقتراح لتطوير التطبيق",()=>{const b=over(),t=el("textarea",null,b),m=el("p","",b);t.maxLength=500;t.rows=5;t.style.width="100%";
 btn("إرسال",async()=>{if(!t.value.trim())return;try{await F.addDoc(F.collection(db,"feedback"),{uid:code,text:t.value.trim(),at:Date.now()});t.value="";m.textContent="وصل اقتراحك";}catch(e){m.textContent="تعذر الإرسال";}},b);btn("إغلاق",()=>b.parentElement.remove(),b);},bar);
btn("شرح التطبيق",tour,bar);
}
