export function extras({F,db,code,logout}){
const el=(t,x,p)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const btn=(x,f,p)=>{const b=el("button",x,p);b.type="button";b.className="xb";b.onclick=f;return b;};
el("style",".xb{padding:10px 14px;margin:4px;border-radius:12px;border:1px solid var(--line);background:var(--surface)}.xo{position:fixed;inset:0;z-index:50;background:var(--bg);overflow:auto;padding:16px}.xo>*{max-width:560px;margin-inline:auto}.xbar{height:8px;border-radius:4px;background:var(--accent)}.xo input{display:block;width:100%;padding:12px;margin-block:8px}",document.head);
const overlay=()=>{const o=el("div",null,document.body);o.className="xo";o.dir="rtl";return o;};
const fmt=n=>n.toLocaleString("en-US",{maximumFractionDigits:2}),sum=a=>a.reduce((s,x)=>s+Number(x.a),0);
async function archive(){
 const o=overlay(),box=el("div",null,o);btn("إغلاق",()=>o.remove(),box);const body=el("div","جاري التحميل…",box);
 try{
  const get=async k=>(await F.getDocs(F.collection(db,"groups",code,k))).docs.map(d=>({...d.data(),id:d.id}));
  const [ent,people]=await Promise.all([get("ent"),get("people")]);
  body.textContent="";const cur=document.getElementById("cur").value,all=ent.filter(x=>x.a>0&&x.d&&(x.c||"ج.م")===cur);
  if(!all.length){body.textContent="لا توجد مشتريات";return;}
  const name=id=>(people.find(p=>p.id===id)||{}).n||"—";
  const years=[...new Set(all.map(x=>x.d.slice(0,4)))].sort().reverse();
  const list=el("div",null,body),M=i=>new Date(2000,i,1).toLocaleDateString("ar-EG",{month:"long"});
  const show=(y,m,d)=>{list.textContent="";if(y)btn("رجوع",()=>d?show(y,m):m?show(y):show(),list);
   el("h3",[d,m&&M(m-1),y].filter(Boolean).join(" - ")||"السنين",list);
   const g=el("div",null,list);g.style.cssText="display:grid;gap:8px;grid-template-columns:repeat("+(m?5:3)+",1fr)";
   const sq=(t,sub,go)=>{const x=btn(t,go,g);x.style.cssText="min-height:68px;margin:0;padding:4px";el("div",sub,x).style.fontSize=".7rem";x.disabled=!sub;if(!sub)x.style.opacity=.45;};
   const inx=p=>all.filter(x=>x.d.startsWith(p)),two=n=>String(n).padStart(2,"0");
   if(!y)[...new Set(all.map(x=>x.d.slice(0,4)))].sort().forEach(v=>sq(v,fmt(sum(inx(v))),()=>show(v)));
   else if(!m)for(let i=1;i<=12;i++){const a=inx(y+"-"+two(i));sq(M(i-1),a.length?fmt(sum(a)):"",()=>show(y,i));}
   else if(!d){for(let i=1;i<=new Date(y,m,0).getDate();i++){const a=inx(y+"-"+two(m)+"-"+two(i));sq(String(i),a.length?fmt(sum(a)):"",()=>show(y,m,i));}
    const a=inx(y+"-"+two(m));[...new Set(a.map(x=>x.p))].forEach(p=>el("p",name(p)+": "+fmt(sum(a.filter(x=>x.p===p))),list));}
   else{g.remove();inx(y+"-"+two(m)+"-"+two(d)).forEach(x=>el("p",(x.n||"مشتريات")+" ← "+fmt(Number(x.a))+" "+cur+" | دفعها "+name(x.p)+(x.rec?" وسجلها "+name(x.rec):""),list));}};
  show();
 }catch(e){body.textContent="تعذر تحميل البيانات. اتأكد من الإنترنت وحاول تاني.";}
}
const K="jp_pin_"+code;
const hash=async(p,s)=>{const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]);return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(s),iterations:150000},k,256))));};
const saved=()=>{try{return JSON.parse(localStorage.getItem(K));}catch(e){return null;}};
el("style",".pin{position:fixed;inset:0;z-index:50;overflow:auto;display:flex;background:linear-gradient(160deg,#13263d,#1f5fa8);color:#fff;text-align:center}.pin>div{margin:auto;width:min(100%,360px);padding:20px;box-sizing:border-box}.dots{display:flex;justify-content:center;gap:14px}.dots i{width:22px;height:22px;border-radius:50%;border:2px solid #fff}.dots i.on{background:#fff}.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;direction:ltr}.keys button{height:74px;border:0;border-radius:22px;background:#fff;color:#13263d;font:inherit;font-size:28px;font-weight:700;box-shadow:0 4px 0 #0005}.keys button:active{transform:translateY(4px);box-shadow:none;background:#cfe2fa}.keys button:disabled{opacity:.4}.pin .lnk{margin-top:18px;background:none;border:1px solid #fff8;color:#fff;border-radius:12px;padding:10px 16px;font:inherit}",document.head);
function pinScreen(mode){
 if(document.getElementById("pinbox"))return;
 const o=el("div",null,document.body);o.id="pinbox";o.className="pin";o.dir="rtl";const b=el("div",null,o);
 el("h2",mode==="set"?"رمز PIN جديد (4 أرقام على الأقل)":"اكتب رمز PIN",b);
 const dots=el("div",null,b);dots.className="dots";const m=el("p","",b);m.setAttribute("role","alert");m.style.minHeight="26px";
 const keys=el("div",null,b);keys.className="keys";let v="",bad=0,busy=false;
 const paint=()=>{const n=mode==="set"?Math.max(4,v.length):((saved()||{}).l||Math.max(4,v.length));dots.textContent="";for(let i=0;i<n;i++)el("i",null,dots).className=i<v.length?"on":"";};
 const lock=x=>[...keys.children].forEach(k=>k.disabled=x);
 const ok=async()=>{if(busy)return;const s=saved();
  if(v.length<4){m.textContent="من 4 لـ 8 أرقام";return;}busy=true;
  try{if(mode==="set"){const salt=crypto.randomUUID();localStorage.setItem(K,JSON.stringify({s:salt,h:await hash(v,salt),l:v.length}));o.remove();return;}
   if(await hash(v,s.s)===s.h){if(mode==="off")localStorage.removeItem(K);o.remove();return;}
   v="";paint();m.textContent="الرمز غلط، حاول تاني";if(++bad>=5){bad=0;lock(true);setTimeout(()=>lock(false),30000);m.textContent="استنى 30 ثانية";}
  }finally{busy=false;}};
 const key=(t,f,label)=>{const k=el("button",t,keys);k.type="button";k.onclick=f;if(label)k.setAttribute("aria-label",label);return k;};
 const num=d=>key(String(d),()=>{if(v.length<8){v+=d;m.textContent="";paint();}});
 [1,2,3,4,5,6,7,8,9].forEach(num);
 key("⌫",()=>{v=v.slice(0,-1);paint();},"حذف");num(0);key("✓",ok,"تأكيد").style.background="#f2c14e";
 paint();
 const link=(t,f)=>{const x=el("button",t,b);x.type="button";x.className="lnk";x.onclick=f;};
 if(mode==="set"||mode==="off")link("إلغاء",()=>o.remove());else link("نسيت الرمز؟ تسجيل خروج",logout);
}
const bar=el("div",null,document.body);bar.style.textAlign="center";
bar.id="fbar";btn("الأرشيف والتقارير",archive,bar).id="arch";
const acct=el("div",null,document.querySelector("main"));acct.id="acct";
const mine=el("div",null,document.querySelector("main"));mine.id="mine";el("h2","حسابي",mine);
const pc=el("div",null,mine);pc.className="card";el("b","قفل PIN",pc);const st=el("p","",pc);el("small","PIN بيقفل التطبيق على الجهاز ده بس، ومش بديل لتسجيل الدخول أو صلاحيات الحساب.",pc);
const state=()=>st.textContent=saved()?"الحالة: مفعّل":"الحالة: متوقف";state();setInterval(state,1000);
const row=(t,go)=>{const b=btn("",go,mine);b.className="card setrow";el("span",t,b);return b;};
row("تعيين / تغيير PIN",()=>{if(saved()){pinScreen("change");const w=setInterval(()=>{if(!document.getElementById("pinbox")){clearInterval(w);pinScreen("set");}},200);}else pinScreen("set");});
row("إيقاف القفل",async()=>{if(saved()&&await window.jpAsk("متأكد إنك عايز توقف قفل PIN؟"))pinScreen("off");});
row("تسجيل خروج",logout);
const pins=el("div");pins.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px";const two=[...mine.querySelectorAll(".setrow")].slice(0,2);mine.insertBefore(pins,two[0]);two.forEach(x=>{x.style.margin="14px 0 0";pins.appendChild(x);});
if(saved())pinScreen("open");
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&saved())pinScreen("open");});
}
