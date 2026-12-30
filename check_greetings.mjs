import {G} from "./greetings.js";
const u=a=>new Set(a).size;
const ok=G.length===365&&u(G.map(r=>r.m+"-"+r.d))===365&&u(G.map(r=>r.t))===365&&G.every(r=>r.t&&r.e);
console.log(ok?"OK 365":"FAIL");process.exit(ok?0:1);
