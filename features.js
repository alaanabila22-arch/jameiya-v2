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
  const sel=el("select",null,body);years.forEach(y=>el("option",y,sel));const list=el("div",null,body);
  const draw=()=>{list.textContent="";const ms=[...Array(12)].map((_,i)=>all.filter(x=>x.d.startsWith(sel.value+"-"+String(i+1).padStart(2,"0"))));const max=Math.max(...ms.map(sum),1);
   ms.forEach((m,i)=>{const d=el("details",null,list);el("summary",new Date(2000,i,1).toLocaleDateString("ar-EG",{month:"long"})+": "+(m.length?fmt(sum(m)):"بلا بيانات"),d);const bar=el("div",null,list);bar.className="xbar";bar.style.width=sum(m)/max*100+"%";
    [...new Set(m.map(x=>x.p))].forEach(p=>el("b",name(p)+": "+fmt(sum(m.filter(x=>x.p===p))),el("div",null,d)));
    [...new Set(m.map(x=>x.d.slice(0,10)))].sort().forEach(day=>{const dd=el("details",null,d);el("summary",day,dd);m.filter(x=>x.d.startsWith(day)).forEach(x=>el("div",(x.n||"مشتريات")+" | "+fmt(Number(x.a))+" | "+name(x.p),dd));});});};
  sel.onchange=draw;draw();
 }catch(e){body.textContent="تعذر تحميل البيانات. اتأكد من الإنترنت وحاول تاني.";}
}
const K="jp_pin_"+code;
const hash=async(p,s)=>{const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(p),"PBKDF2",false,["deriveBits"]);return btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(s),iterations:150000},k,256))));};
const saved=()=>{try{return JSON.parse(localStorage.getItem(K));}catch(e){return null;}};
function pinScreen(mode){
 if(document.getElementById("pinbox"))return;
 const o=overlay();o.id="pinbox";const b=el("div",null,o);el("h2",mode==="set"?"رمز PIN جديد (4 أرقام على الأقل)":"اكتب رمز PIN",b);
 const i=el("input",null,b);i.type="password";i.inputMode="numeric";const m=el("p","",b);let bad=0;
 btn("تأكيد",async()=>{const s=saved();
  if(mode==="set"){if(!/^\d{4,8}$/.test(i.value)){m.textContent="من 4 لـ 8 أرقام";return;}const salt=crypto.randomUUID();localStorage.setItem(K,JSON.stringify({s:salt,h:await hash(i.value,salt)}));o.remove();return;}
  if(await hash(i.value,s.s)===s.h){if(mode==="off")localStorage.removeItem(K);o.remove();return;}
  i.value="";m.textContent="الرمز غلط";if(++bad>=5){bad=0;i.disabled=true;setTimeout(()=>i.disabled=false,30000);m.textContent="استنى 30 ثانية";}},b);
 if(mode==="set"||mode==="off")btn("إلغاء",()=>o.remove(),b);
 else btn("نسيت الرمز؟ تسجيل خروج",()=>{localStorage.removeItem(K);logout();},b);
}
const bar=el("div",null,document.body);bar.style.textAlign="center";
bar.id="fbar";btn("الأرشيف والتقارير",archive,bar).id="arch";
btn("تعيين / تغيير PIN",()=>{if(saved()){pinScreen("change");const w=setInterval(()=>{if(!document.getElementById("pinbox")){clearInterval(w);pinScreen("set");}},200);}else pinScreen("set");},bar);
btn("إيقاف القفل",()=>saved()&&pinScreen("off"),bar);
btn("تسجيل خروج",logout,bar);
if(saved())pinScreen("open");
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&saved())pinScreen("open");});
}
