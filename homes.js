const el=(t,x,p)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const btn=(x,f,p,sec)=>{const b=el("button",x,p);b.type="button";b.className=sec?"add sec":"add";b.onclick=async()=>{b.disabled=true;try{await f();}catch(e){alert("تعذر التنفيذ. اتأكد من الصلاحية والإنترنت.");}b.disabled=false;};return b;};
const inp=(t,p)=>{const i=el("input",null,p);i.placeholder=t;i.setAttribute("aria-label",t);return i;};
export async function pick({F,db,user,box,show,logout}){
 const uid=user.uid,U=F.doc(db,"users",uid),u=(await F.getDoc(U)).data()||{},full=((u.first||"")+" "+(u.last||"")).trim()||user.displayName||"";
 const enter=async(gid,name)=>{await F.setDoc(U,{active:gid,groups:{[gid]:name}},{merge:true});location.reload();};
 if(u.active){const m=await F.getDoc(F.doc(db,"groups",u.active,"members",uid));
  if(m.exists()){const pid=m.data().pid||uid,pr=F.doc(db,"groups",u.active,"people",pid);if(!(await F.getDoc(pr)).exists())await F.setDoc(pr,{id:pid,n:full,o:Date.now()});localStorage.setItem("jp_me",pid);window.homeName=(u.groups||{})[u.active];return u.active;}}
 show("join");box.textContent="";const c=el("div",null,box);c.className="card";el("h2","أهلاً "+full,c);
 Object.entries(u.groups||{}).forEach(([g,n])=>btn(n,async()=>{if((await F.getDoc(F.doc(db,"groups",g,"members",uid))).exists())await enter(g,n);else{await F.updateDoc(U,{["groups."+g]:F.deleteField(),active:""});location.reload();}},c,true));
 const nm=inp("اسم السكن",c);btn("إنشاء سكن",async()=>{const n=nm.value.trim();if(!n)return;const g=F.doc(F.collection(db,"homes")).id,b=F.writeBatch(db);b.set(F.doc(db,"homes",g),{name:n,owner:uid});b.set(F.doc(db,"groups",g,"members",uid),{role:"admin",name:full});await b.commit();await enter(g,n);},c);
 const cd=inp("رمز الدعوة",c),msg=el("p","",c);
 btn("الانضمام إلى سكن",async()=>{const k=cd.value.trim();if(!k)return;const s=await F.getDoc(F.doc(db,"invites",k)).catch(()=>null);const v=s&&s.data();
  if(!v||v.exp<Date.now()){msg.textContent="الدعوة منتهية أو ملغاة. اطلب دعوة جديدة من المشرف.";return;}
  if(!confirm("تنضم إلى سكن «"+v.name+"»؟"))return;await F.setDoc(F.doc(db,"groups",v.gid,"members",uid),{role:"member",name:full,inv:k});await enter(v.gid,v.name);},c);
 btn("تسجيل الخروج",logout,c,true);return null;
}
export function panel({F,db,user,code,logout,AU}){
 const uid=user.uid,legacy=uid===code;
 const open=async()=>{const o=el("div",null,document.body);o.className="xo";o.dir="rtl";const c=el("div",null,o);btn("إغلاق",()=>o.remove(),c,true);
  el("h2",window.homeName||"السكن والأعضاء",c);
  const [ms,h]=await Promise.all([F.getDocs(F.collection(db,"groups",code,"members")),F.getDoc(F.doc(db,"homes",code))]);
  const all=ms.docs.map(d=>({id:d.id,...d.data()})),owner=(h.data()||{}).owner,admin=legacy||all.some(m=>m.id===uid&&m.role==="admin"),again=()=>{o.remove();open();};
  all.forEach(m=>{const r=el("div",null,c);r.className="card";el("b",m.name+(m.id===owner?" (المشرف الأساسي)":m.role==="admin"?" (مشرف)":""),r);
   if(admin&&m.id!==owner&&m.id!==uid){const ref=F.doc(db,"groups",code,"members",m.id);
    btn(m.role==="admin"?"إزالة الإشراف":"تعيين مشرف",async()=>{await F.updateDoc(ref,{role:m.role==="admin"?"member":"admin"});again();},r,true);
    btn("إزالة من السكن",async()=>{if(confirm("هيفقد الوصول للسكن، وسجلاته هتفضل محفوظة. متأكد؟")){await F.deleteDoc(ref);again();}},r,true);
    if(uid===owner&&m.role==="admin")btn("نقل الإشراف الأساسي",async()=>{if(confirm("متأكد من نقل الإشراف الأساسي؟")){await F.updateDoc(F.doc(db,"homes",code),{owner:m.id});again();}},r,true);}});
  const get=async k=>(await F.getDocs(F.collection(db,"groups",code,k))).docs.map(d=>({...d.data(),id:d.id}));
  if(admin)for(const m of all.filter(m=>m.id!==owner&&!m.pid)){btn("ربط "+m.name+" باسم قديم",async()=>{const [ps,ent]=await Promise.all([get("people"),get("ent")]);
    if(ent.some(x=>x.p===m.id||x.rec===m.id)){alert("العضو سجل مشتريات بالاسم الجديد، فمينفعش يتربط.");return;}
    const box=el("div",null,c);box.className="card";el("b","اختار الاسم القديم لـ "+m.name,box);const used=new Set(all.flatMap(x=>[x.id,x.pid]));
    ps.filter(p=>!used.has(p.id)).forEach(p=>btn(p.n,async()=>{if(!confirm("تأكيد ربط "+m.name+" بالاسم «"+p.n+"»؟"))return;const b=F.writeBatch(db);b.update(F.doc(db,"groups",code,"members",m.id),{pid:p.id});b.delete(F.doc(db,"groups",code,"people",m.id));await b.commit();again();},box,true));},c,true);}
  const save=(name,text,type)=>{const a=el("a");a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();};
  btn("تصدير المشتريات CSV",async()=>{const [ps,ent]=await Promise.all([get("people"),get("ent")]),n=i=>(ps.find(p=>p.id===i)||{}).n||"";
   const q=v=>'"'+String(v??"").replace(/^[=+\-@]/,"'$&").replaceAll('"','""')+'"';
   save("jameiya.csv","\ufeff"+[["التاريخ","الوصف","المبلغ","العملة","الدافع","المسجل"],...ent.map(x=>[x.d,x.n,x.a,x.c||"ج.م",n(x.p),n(x.rec)])].map(r=>r.map(q).join(",")).join("\r\n"),"text/csv");},c,true);
  if(admin){btn("تنزيل نسخة احتياطية",async()=>{const o={code};for(const k of ["people","ent","trash"])o[k]=await get(k);save("jameiya-backup.json",JSON.stringify(o),"application/json");},c,true);
   el("p","استرجاع نسخة (بيضيف ويحدّث، ومش بيمسح):",c);const file=el("input",null,c);file.type="file";file.accept=".json";
   file.onchange=async()=>{try{const o=JSON.parse(await file.files[0].text());if(o.code!==code){alert("النسخة دي لسكن تاني.");return;}if(!confirm("استرجاع النسخة؟"))return;
    for(const k of ["people","ent","trash"])for(const x of o[k]||[])await F.setDoc(F.doc(db,"groups",code,k,x.id),x);alert("تم الاسترجاع");}catch(e){alert("تعذر الاسترجاع. راجع الملف والإنترنت.");}};}
  if(admin){const out=inp("رمز الدعوة",c);out.readOnly=true;
   btn("نسخ النص",async()=>{if(!out.value){alert("اعمل دعوة جديدة الأول.");return;}const t="انضم لسكن «"+(window.homeName||user.email.split("@")[0])+"» في تطبيق جمعية السكن\n"+location.origin+location.pathname+"\nرمز الدعوة: "+out.value;
    try{await navigator.clipboard.writeText(t);alert("تم النسخ");}catch(e){prompt("تعذر النسخ التلقائي. انسخ النص من هنا:",t);}},c,true);
   btn("دعوة جديدة (صالحة 7 أيام)",async()=>{const k=crypto.randomUUID().replaceAll("-","").slice(0,16);await F.setDoc(F.doc(db,"invites",k),{gid:code,name:window.homeName||user.email.split("@")[0],exp:Date.now()+6048e5});out.value=k;},c);
   btn("إلغاء كل الدعوات",async()=>{const s=await F.getDocs(F.query(F.collection(db,"invites"),F.where("gid","==",code)));await Promise.all(s.docs.map(d=>F.deleteDoc(d.ref)));out.value="";alert("اتلغت");},c,true);}
  if(!legacy){
   if(uid!==owner)btn("مغادرة السكن",async()=>{if(!confirm("هتفقد الوصول، وسجلاتك هتفضل محفوظة. متأكد؟"))return;await F.deleteDoc(F.doc(db,"groups",code,"members",uid));await F.updateDoc(F.doc(db,"users",uid),{["groups."+code]:F.deleteField(),active:""});location.reload();},c,true);}
 };
 const mine=document.getElementById("mine"),pc=el("div");pc.className="card";mine.querySelector("h2").after(pc);
 el("p","اسم المستخدم : "+(legacy?user.email.split("@")[0]:(user.displayName||"")),pc);if(!legacy)el("p","البريد الالكتروني : "+user.email,pc);
 el("b","تغيير كلمة المرور",pc);if(legacy)el("p","ده حساب مشترك: الباسورد الجديد لازم يوصل لكل اللي بيستخدمه.",pc);
 const [op,np,np2]=["كلمة المرور الحالية","كلمة المرور الجديدة (8 على الأقل)","تأكيد كلمة المرور الجديدة"].map(t=>{const i=inp(t,pc);i.type="password";i.style.cssText="display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:12px";return i;});
 const msg=el("p","",pc);msg.setAttribute("role","alert");
 btn("تغيير كلمة المرور",async()=>{if(np.value.length<8||np.value!==np2.value){msg.textContent="الجديدة 8 خانات على الأقل، ولازم تتطابق مع التأكيد.";return;}
  try{await AU.reauthenticateWithCredential(user,AU.EmailAuthProvider.credential(user.email,op.value));await AU.updatePassword(user,np.value);op.value=np.value=np2.value="";msg.textContent="اتغيرت كلمة المرور.";}catch(e){msg.textContent="تعذر التغيير. راجع كلمة المرور الحالية والإنترنت.";}},pc);
 const a=document.getElementById("acct"),b=el("button",null,null);b.type="button";b.className="card setrow";el("span","السكن والأعضاء",b);b.onclick=open;a.prepend(b);
}
