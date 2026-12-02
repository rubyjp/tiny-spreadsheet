import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>v!==null&&typeof v==='object';
const E=c=>({e:c});
const VAL=E('#VALUE!'),DIV=E('#DIV/0!'),NUM=E('#NUM!'),NA=E('#N/A'),REF=E('#REF!'),NAM=E('#NAME?'),CIR=E('#CIRC!');
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?[\d.eE+-]+)\s*(%?)\s*$/;
const E0=Date.UTC(1899,11,30);
const N=v=>{
if(typeof v!=='string'){
if(e(v))throw v;
return v===null?0:+v;
}
const m=NR.exec(v);
if(!m)throw VAL;
const n=+m[1];
if(n!==n)throw VAL;
return m[2]?n/100:n;
};
const T=v=>{
if(typeof v==='string')return v;
if(v===null)return'';
if(typeof v==='boolean')return v?'TRUE':'FALSE';
if(e(v))throw v;
return''+ +v.toPrecision(15);
};
const B=v=>{
if(typeof v!=='string'){
if(e(v))throw v;
return v===null?false:!!v;
}
const s=v.toLowerCase();
if(s==='true')return true;
if(s==='false')return false;
throw VAL;
};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const C=(a,b)=>{
if(a===null&&b===null)return 0;
if(a===null)a=bl(b);
else if(b===null)b=bl(a);
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
let K=[],P=0,EG=[];
const tk=s=>{
const t=[];
let m;
while(m=RX.exec(s))t.push(m);
return t;
};
const io=v=>P<K.length&&K[P][5]===v;
const ex=v=>{if(!io(v))throw 0;P++;};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pe=m=>{
let a,t=K[P++];
if(!t)throw 0;
if(t[5]==='-'||t[5]==='+')a=['u',t[5],pe(6)];
else if(t[1]!==undefined)a=['n',+t[1]];
else if(t[2]!==undefined)a=['n',t[2].slice(1,-1).replaceAll('""','"')];
else if(t[3]!==undefined){
const q=t[3].replaceAll('$','').split(':'),b=q[1],c1=q[0].charCodeAt(0)-64,r1=+q[0].slice(1);
if(b===undefined)a=['r',c1,r1];
else{const c2=b.charCodeAt(0)-64,r2=+b.slice(1);a=['r',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)];}
EG.push(a);
}
else if(t[4]!==undefined){
const w=t[4].toUpperCase();
if(io('(')){P++;const g=[];if(!io(')')){g.push(pe(0));while(io(',')){P++;g.push(pe(0));}}ex(')');a=['c',w,g];}
else if(w==='TRUE')a=['n',true];
else if(w==='FALSE')a=['n',false];
else a=['m',w];
}
else if(t[5]==='('){a=pe(0);ex(')');}
else throw 0;
for(;;){
const o=K[P];
if(!o||o[5]===undefined)break;
if(o[5]==='%'){P++;a=['p',a];continue;}
const b=BP[o[5]];
if(b===undefined||b<m)break;
P++;a=['b',o[5],a,pe(b+1)];
}
return a;
};
const ps=s=>{K=tk(s);P=0;EG=[];const t=pe(0);if(P<K.length)throw 0;return t;};
const co=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const rt=n=>n[0]==='r'?(n.length<4?[n[1],n[2],n[1],n[2]]:n.slice(1)):null;
const fi=x=>{if(!Number.isFinite(x))throw NUM;return x;};
const ar=(a,l,h)=>{if(a.length<l||a.length>h)throw VAL;};
const run=text=>{
const at={},fs=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const tb=ln.indexOf('\t'),c=ln.charCodeAt(0)-64,r=+ln.slice(1,tb),s=ln.slice(tb+1),f=s[0]==='=';
const x={c,r,ref:ln.slice(0,tb),a:f?ps(s.slice(1)):null,v:f?undefined:co(s),eg:f?EG:null};
at[r*32+c]=x;
if(f)fs.push(x);
}
for(const x of fs){
const out=new Set();
for(const n of x.eg){
if(n.length===3){const g=at[n[2]*32+n[1]];if(g&&g.a)out.add(g);}
else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.add(g);
}
x.dp=out;
}
for(const x of fs){
const sn=[],st=[...x.dp];
while(st.length){
const g=st.pop();
if(g===x){x.cy=true;break;}
if(sn.includes(g))continue;
sn.push(g);
for(const h of g.dp)st.push(h);
}
}
const vl=(c,r)=>{
const x=at[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(x.cy)return CIR;
if(x.v===undefined){
try{x.v=ev(x.a);if(x.v===null)x.v=0;}
catch(q){x.v=e(q)?q:VAL;}
}
return x.v;
};
const cs=q=>{
const o=[];
for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));
return o;
};
const ns=a=>{
const o=[];
for(const x of a){
const q=rt(x);
if(q){for(const v of cs(q)){if(e(v))throw v;if(typeof v==='number')o.push(v);}}
else o.push(N(ev(x)));
}
return o;
};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||e(x)||rk(x)!==rk(v))continue;
const o=C(x,v);
if(t===0){if(o===0)return k;continue;}
if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const ev=n=>{
switch(n[0]){
case'n':return n[1];
case'm':throw NAM;
case'r':{
if(n.length!==3)throw VAL;
const x=vl(n[1],n[2]);
if(e(x))throw x;
return x;
}
case'p':return N(ev(n[1]))/100;
case'u':{
if(n[1]==='+')return ev(n[2]);
const x=N(ev(n[2]));
return x===0?0:-x;
}
case'c':{
const f=G[n[1]];
if(!f)throw NAM;
const r=f(n[2]);
if(e(r))throw r;
return r;
}
case'b':{
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&')return T(a)+T(b);
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){
const c=C(a,b);
return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];
}
const x=N(a),y=N(b);
if(o==='^'){
const p=Math.pow(x,y);
if(x===0&&y===0||Number.isNaN(p))throw NUM;
if(x===0&&y<0)throw DIV;
return fi(p);
}
if(o==='/'&&y===0)throw DIV;
return fi(o==='+'?x+y:o==='-'?x-y:o==='/'?x/y:x*y);
}
}
};
const wn=a=>Math.trunc(N(ev(a)));
const sd=(a,l)=>{
ar(a,1,2);
const t=T(ev(a[0])),n=a.length===2?wn(a[1]):1;
if(n<0)throw VAL;
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const pt=(a,k)=>{
ar(a,1,1);
const n=Math.floor(N(ev(a[0])));
if(n<61||n>2958465)throw NUM;
const d=new Date(E0+n*864e5);
return k===0?d.getUTCFullYear():k===1?d.getUTCMonth()+1:d.getUTCDate();
};
const vr=a=>{
const v=ev(a[0]);
if(v===null)throw NA;
const q=rt(a[1]);
if(!q)throw VAL;
return[v,q];
};
const G={
SUM:a=>fi(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);if(!x.length)throw DIV;return fi(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
COUNT:a=>{
let n=0;
for(const x of a){
const q=rt(x);
if(q){for(const v of cs(q))if(typeof v==='number')n++;continue;}
let v;
try{v=ev(x);}catch{continue;}
if(typeof v==='number'||typeof v==='boolean')n++;
else if(typeof v==='string'){try{N(v);n++;}catch{}}
}
return n;
},
IF:a=>{
ar(a,2,3);
return B(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false;
},
VLOOKUP:a=>{
ar(a,3,4);
const[v,q]=vr(a),col=wn(a[2]),ap=a.length===4?B(ev(a[3])):true;
if(col<1)throw VAL;
if(col>q[2]-q[0]+1)throw REF;
const k=lk(v,cs([q[0],q[1],q[0],q[3]]),ap?1:0);
if(k<0)throw NA;
return vl(q[0]+col-1,q[1]+k);
},
INDEX:a=>{
ar(a,2,3);
const q=rt(a[0]);
if(!q)throw VAL;
let row=wn(a[1]),col=1;
if(a.length===3)col=wn(a[2]);
else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}
if(row<1||col<1)throw VAL;
if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw REF;
return vl(q[0]+col-1,q[1]+row-1);
},
MATCH:a=>{
ar(a,2,3);
const[v,q]=vr(a);
let t=1;
if(a.length===3)t=Math.sign(wn(a[2]));
if(q[1]!==q[3]&&q[0]!==q[2])throw NA;
const k=lk(v,cs(q),t);
if(k<0)throw NA;
return k+1;
},
CONCAT:a=>a.map(x=>{const q=rt(x);return(q?cs(q):[ev(x)]).map(T).join('');}).join(''),
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{
ar(a,1,1);
return T(ev(a[0])).length;
},
DATE:a=>{
ar(a,3,3);
const p=a.map(wn);
if(p[0]<1900||p[0]>9999)throw NUM;
const s=(Date.UTC(p[0],p[1]-1,p[2])-E0)/864e5;
if(!(s>=61&&s<=2958465))throw NUM;
return s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
let out='';
for(const x of fs){
const v=vl(x.c,x.r);
out+=x.ref+'\t'+(e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0))+'\n';
}
return out;
};
for(const d of readdirSync(I).sort()){
try{
mkdirSync(O+'/'+d,{recursive:true});
writeFileSync(O+'/'+d+'/values.txt',run(readFileSync(I+'/'+d+'/workbook.txt','utf8')));
}catch{}
}
