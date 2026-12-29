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
const hi=el("h3","مرحباً",head);main.insertBefore(head,main.querySelector(".nav"));
F.getDocs(col("people")).then(s=>{const p=s.docs.find(d=>d.id===me);hi.textContent="مرحباً "+(p?p.data().n:"");});
const only=(t,keep)=>`body[data-tab=${t}] main>*:not(#net)${keep.map(k=>`:not(${k})`).join("")}{display:none!important}`;
el("style",only("home",["h1","#homeHead",".nav",".hero"])+only("buy",[".nav","#f","#daysec"])+only("pay",[".nav","#accsec"])+only("idea",["#dinner"])+only("set",["details"])+
"body:not([data-tab=set]) #themeBtn,body:not([data-tab=buy]):not([data-tab=set]) #fbar,body:not([data-tab=pay]):not([data-tab=set]) #mbar,body[data-tab=buy] #fbar>:not(#arch),body[data-tab=set] #arch,body[data-tab=set] #wa,body[data-tab=pay] #mbar>:not(#wa){display:none!important}",document.head);
const nav=el("nav",null,document.body);nav.style.cssText="position:fixed;bottom:0;inset-inline:0;z-index:20;display:flex;justify-content:center;background:var(--surface);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)";
const tb=[["home","الرئيسية"],["buy","المشتريات"],["pay","التسوية"],["idea","الاقتراحات"],["set","الإعدادات"]].map(([k,n])=>{const x=btn(n,()=>go(k),nav);x.style.cssText="flex:1;min-height:52px;font-size:.8rem;border:0;background:none";x.dataset.k=k;return x;});
function go(k){document.body.dataset.tab=k;tb.forEach(x=>{const on=x.dataset.k===k;x.style.color=on?"var(--accent)":"var(--muted)";x.style.fontWeight=on?"700":"400";});scrollTo(0,0);}
go("home");
const bar=el("div",null,document.body);bar.style.textAlign="center";bar.id="mbar";
btn("معاينة ومشاركة واتساب",()=>{const b=over(),t=el("textarea",null,b);t.value=text();t.rows=14;t.style.width="100%";
 btn("فتح واتساب",()=>window.open("https://wa.me/?text="+encodeURIComponent(t.value),"_blank","noopener"),b);btn("إغلاق",()=>b.parentElement.remove(),b);},bar).id="wa";
btn("اقتراح لتطوير التطبيق",()=>{const b=over(),t=el("textarea",null,b),m=el("p","",b);t.maxLength=500;t.rows=5;t.style.width="100%";
 btn("إرسال",async()=>{if(!t.value.trim())return;try{await F.addDoc(F.collection(db,"feedback"),{uid:code,text:t.value.trim(),at:Date.now()});t.value="";m.textContent="وصل اقتراحك";}catch(e){m.textContent="تعذر الإرسال";}},b);btn("إغلاق",()=>b.parentElement.remove(),b);},bar);
btn("إفراغ سلة المحذوفات نهائياً",()=>{const b=over();el("p","الحذف نهائي ولا يمكن استرجاعه. اكتب كلمة مرور السكن:",b);const i=el("input",null,b),m=el("p","",b);i.type="password";
 btn("حذف نهائي",async()=>{try{await verify(i.value);const s=await F.getDocs(col("trash"));await Promise.all(s.docs.map(d=>F.deleteDoc(d.ref)));b.parentElement.remove();}catch(e){m.textContent="كلمة المرور غلط أو مفيش اتصال";}},b);btn("إلغاء",()=>b.parentElement.remove(),b);},bar);
}
