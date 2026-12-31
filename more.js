export function more({F,db,code,user,me,ME,text,verify}){
const el=(t,x,p)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const btn=(x,f,p)=>{const b=el("button",x,p);b.type="button";b.className="xb";b.onclick=f;return b;};
const over=()=>{const o=el("div",null,document.body);o.className="xo";o.dir="rtl";return el("div",null,o);};
const col=k=>F.collection(db,"groups",code,k);
F.setDoc(F.doc(db,"households",code),{name:window.homeName||user.email.split("@")[0],last:Date.now()},{merge:true}).catch(()=>{});
/* الاسم الأول والأخير إجباري */
const ok=n=>/^\p{L}{2,20}(\s+\p{L}{2,20})+$/u.test(n.trim());
F.getDocs(col("people")).then(s=>{const ps=s.docs.map(d=>({...d.data(),id:d.id}));if(ps.some(p=>p.id===me&&ok(p.n||"")))return;
 const b=over(),done=id=>{localStorage.setItem(ME,id);location.reload();};
 el("h2","حساب السكن: "+(window.homeName||user.email.split("@")[0]),b);el("p","اسمك الشخصي بيحدد مين قام بالعملية",b);
 ps.filter(p=>ok(p.n||"")).forEach(p=>btn(p.n,()=>done(p.id),b));
 const a=el("input",null,b),z=el("input",null,b),m=el("p","",b);a.placeholder="الاسم الأول";z.placeholder="الاسم الأخير";
 btn("متابعة",async()=>{const n=a.value.trim()+" "+z.value.trim();if(!a.value.trim()||!z.value.trim()||!ok(n)){m.textContent="اكتب الاسم الأول والأخير بحروف فقط";return;}
  const old=ps.find(p=>p.id===me),id=old?me:"p"+Date.now();await F.setDoc(F.doc(db,"groups",code,"people",id),{id,n,o:old?old.o||0:Date.now()});done(id);},b);});
/* الأقسام */
const main=document.querySelector("main"),head=el("div");head.id="homeHead";head.style.textAlign="center";
const img=el("img",null,head);img.src="./icon-192.png";img.alt="شعار التطبيق";img.width=img.height=104;img.style.borderRadius="24px";el("h3","جمعية السكن",head).style.margin="6px 0";
const ttl=el("h2");ttl.id="ttl";main.prepend(ttl);
const hi=el("h3","مرحباً",head);const daily=el("p","",main);daily.id="daily";main.insertBefore(head,main.querySelector(".nav"));
import("./greetings.js").then(({G})=>{const up=()=>{let [,m,d]=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-").map(Number);if(m===2&&d===29)d=28;const r=G.find(x=>x.m===m&&x.d===d);if(r)daily.textContent=r.t+" "+r.e;};up();setInterval(up,60000);document.addEventListener("visibilitychange",up);});
F.getDocs(col("people")).then(s=>{const p=s.docs.find(d=>d.id===me);hi.textContent="مرحباً "+(p?p.data().n:"");});
const only=(t,keep)=>`body[data-tab=${t}] main>*:not(#net):not(#ttl)${keep.map(k=>`:not(${k})`).join("")}{display:none!important}`;
el("style",only("home",["#daily","#homeHead",".nav",".hero"])+only("buy",[".nav","#f","#daysec"])+only("pay",[".nav","#accsec"])+only("idea",["#dinner"])+only("me",["#mine"])+only("set",["details","#curc","#fbk","#wac","#themeBtn","#acct"])+
"body[data-tab=set] #themeBtn{display:block}body[data-tab=home] main{min-height:calc(100vh - 90px);display:flex;flex-direction:column}body[data-tab=home] .hero{margin-block:auto}body{padding-bottom:calc(130px + env(safe-area-inset-bottom))!important}.xo{padding-bottom:110px!important}body[data-tab=buy] :is(#prev,#next,#mrange){display:none!important}body[data-tab=buy] .nav{justify-content:center}#mname2{display:none}body[data-tab=pay] #mname{display:none}body[data-tab=pay] #mname2{display:block}.setrow,#themeBtn.setrow{width:100%;margin:14px 0 0;text-align:right;font:inherit;font-weight:500;color:var(--ink);cursor:pointer;border-radius:22px;padding:14px!important}.setrow span{display:block;padding:8px 2px}.setrow span::before{content:'◂ '}.setrow:active{opacity:.7}#ttl{display:block;text-align:center!important;justify-content:center;margin:4px 0 8px;width:100%}.hero>.xb{color:var(--ink);font-size:20px;min-width:48px}#mine>h2{display:none}#daily{order:9;margin:auto 0 0;padding:14px;border-radius:14px;background:#13263d;color:#ffd76a;text-align:center;font-weight:700;line-height:1.7}body[data-tab=buy] #mname::before{content:\'اليوم: \'}#arch,#fbk button,#mbar>.xb,button.add.sec{background:var(--accent)!important;color:var(--on-accent)!important;border:0!important}#leave{color:var(--over)!important;border:2px solid var(--over)!important;border-radius:14px;padding:10px 16px}body.hv :is(#tot,#share,#np){font-size:0!important}body.hv :is(#tot,#share,#np)::after{content:'••••';font-size:24px}body:not([data-tab=buy]):not([data-tab=set]) #fbar,body:not([data-tab=pay]):not([data-tab=set]) #mbar,body[data-tab=buy] #fbar>:not(#arch),body[data-tab=set] #arch,body[data-tab=set] #wa,body[data-tab=pay] #mbar>:not(#wa),body:not([data-tab=set]):not([data-tab=pay]) #mbar{display:none!important}",document.head);
const nav=el("nav",null,document.body);nav.style.cssText="position:fixed;bottom:0;inset-inline:0;z-index:20;display:flex;justify-content:center;background:var(--surface);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)";
const tb=[["home","الرئيسية","🏠"],["buy","المشتريات","🛒"],["pay","التسوية","🤝"],["idea","الاقتراحات","💡"],["set","الإعدادات","⚙️"],["me","حسابي","👤"]].map(([k,n,ic])=>{const x=btn("",()=>go(k),nav);el("div",ic,x).style.fontSize="1.2rem";el("div",n,x);x.style.cssText="flex:1;min-width:0;min-height:52px;font-size:.66rem;border:1px solid var(--accent);border-radius:12px;margin:6px 2px;padding:0";x.dataset.k=k;return x;});
function go(k){document.body.dataset.tab=k;ttl.textContent={home:"الرئيسية",buy:"المشتريات",pay:"التسوية",idea:"الاقتراحات",set:"الإعدادات",me:"حسابي"}[k];if(k==="buy"){const n=document.getElementById("next");for(let i=0;i<600&&!n.disabled;i++)n.click();}tb.forEach(x=>{const on=x.dataset.k===k;x.style.background=on?"var(--accent)":"var(--surface)";x.style.color=on?"var(--on-accent)":"var(--accent)";x.setAttribute("aria-current",on);x.style.fontWeight=on?"700":"400";});try{localStorage.setItem("jp_tab",k);}catch(e){}scrollTo(0,0);}
go(tb.some(x=>x.dataset.k===localStorage.getItem("jp_tab"))?localStorage.getItem("jp_tab"):"home");
/* العين */
const flip=h=>{document.body.classList.toggle("hv",h);eye.textContent=h?"🙈":"👁";localStorage.setItem("jp_hide",h?"1":"");};
const eye=btn("👁",()=>flip(!document.body.classList.contains("hv")),null);eye.setAttribute("aria-label","إظهار أو إخفاء الملخص");document.querySelector(".hero").prepend(eye);flip(!!localStorage.getItem("jp_hide"));
const bar=el("div",null,document.body);bar.style.textAlign="center";bar.id="mbar";
btn("معاينة ومشاركة واتساب",()=>{const b=over(),t=el("textarea",null,b);t.value=text();t.rows=14;t.style.width="100%";
 btn("فتح واتساب",()=>window.open("https://wa.me/?text="+encodeURIComponent(t.value),"_blank","noopener"),b);btn("إغلاق",()=>b.parentElement.remove(),b);},bar).id="wa";
/* العملة تحت الأشخاص */
const cc=el("div");cc.className="card";cc.id="curc";cc.style.padding="16px";el("h2","العملة",cc);const sl=document.getElementById("cur"),old=sl.closest("label");cc.appendChild(sl);if(old)old.remove();document.getElementById("peopled").after(cc);
const fbk=el("div");fbk.id="fbk";fbk.className="card";el("h2","اقتراحات لتطوير التطبيق",fbk);
const ta=el("textarea",null,fbk);ta.rows=4;ta.maxLength=500;ta.placeholder="اكتب اقتراحك هنا";ta.setAttribute("aria-label","اقتراحك");ta.style.cssText="width:100%;box-sizing:border-box;padding:12px;font:inherit;border-radius:12px";
const fm=el("p","",fbk);fm.setAttribute("role","status");
const send=btn("إرسال الاقتراح",async()=>{const t=ta.value.trim();if(t.length<3){fm.textContent="اكتب اقتراحك الأول.";return;}send.disabled=true;fm.textContent="";
 try{if(!navigator.onLine)throw 0;await F.addDoc(F.collection(db,"feedback"),{uid:user.uid,home:code,text:t,at:Date.now()});ta.value="";fm.textContent="وصل اقتراحك، شكرا.";}catch(e){fm.textContent="تعذر الإرسال. اتأكد من الإنترنت وحاول تاني.";}send.disabled=false;},fbk);send.classList.add("add");
cc.after(fbk);
const wac=el("div");wac.id="wac";wac.className="card";el("h2","تواصل معنا",wac);const wl=el("a","💬 تواصل معنا عبر واتساب",wac);wl.href="https://wa.me/201141624190";wl.target="_blank";wl.rel="noopener";wl.style.cssText="display:block;text-align:center;padding:14px;border-radius:14px;background:var(--accent);color:var(--on-accent);font-weight:700;text-decoration:none";fbk.after(wac);
const th=document.getElementById("themeBtn");document.getElementById("invd").after(th);th.className="card setrow";th.innerHTML="<span>تغيير المظهر</span>";
}
