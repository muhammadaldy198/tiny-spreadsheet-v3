M=Math;({mkdirSync:Q,readdirSync:Y,readFileSync:L,writeFileSync:Z}=require('fs'));({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:W='/output'}=process.env)
;[V,A,U,D,E,R]='#VALUE! #N/A #NUM! #DIV/0! #NAME? #REF!'.split` `
th=v=>{throw v}
e=v=>v?.[0]=='#'
t=v=>(typeof v)[0]
r=Array.isArray
n=v=>t(v)=='s'&&v.endsWith('%')?v.slice(0,-1)/100:+v
N=v=>isNaN(v=n(v))?th(V):v
T=v=>v==null?'':t(v)=='n'?''+(+v.toPrecision(15)):t(v)=='b'?(v+'').toUpperCase():v
H=v=>t(v)=='s'?v=='TRUE'?!0:v=='FALSE'?!1:th(V):!!v
q=v=>'nsb'.indexOf(t(v))
cp=(a,b)=>{a??=[0,'',!1][q(b)];b??=[0,'',!1][q(a)];return q(a)-q(b)||(t(a)=='s'&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))}
S=v=>{v=r(v)?v[2]?th(V):v[0][0]:v;return e(v)?th(v):v}
J=a=>M.trunc(N(S(a())))
agg=k=>(...a)=>{v=a.flatMap(d=>{try{s=d()}catch(x){if(k!=4)th(x);return[]}g=r(s);return(g?s[0]:[s]).filter(z=>k==4?g?t(z)=='n':z!=null&&!isNaN(n(z)):e(z)||k==5||!g||t(z)=='n').map(z=>k==4?1:e(z)?th(z):k==5?T(z):g?z:N(z))});s=v.reduce((p,c)=>p+c,0);g=v.length;return k==5?v.join(''):k==4?g:k==1?g?s/g:th(D):k?g?M[k<3?'min':'max'](...v):0:s}
SUM=agg(0);AVERAGE=agg(1);MIN=agg(2);MAX=agg(3);COUNT=agg(4);CONCAT=agg(5)
IF=(c,a,b)=>H(S(c()))?S(a()):S(b())
lr=(k,x)=>(a,b)=>{x=T(S(a()));c=b?J(b):1;return k==2?x.length:c<0?th(V):x.slice(k?-c||x.length:0,k?x.length:c)}
LEFT=lr(0);RIGHT=lr(1);LEN=lr(2)
DATE=(a,b,c)=>{z=Date.UTC(a(),b()-1,c())/864e5+25569;return z>60&&z<2958466?z:th(U)}
ym=k=>a=>+new Date((M.floor(N(S(a())))-25569)*864e5).toISOString().slice([0,5,8][k],[4,7,10][k])
YEAR=ym(0);MONTH=ym(1);DAY=ym(2)
lk=(m,s,o,w,h)=>(...a)=>{s=(m?a[1]:a[0])();if(!r(s))th(V);o=s[0];w=s[1];h=o.length/w;if(!m){y=J(a[1]);c=a[2]?J(a[2]):1;return y<1||c<1?th(V):y>h||c>w?th(R):o[(y-1)*w+c-1]}z=S(a[0]());if(z==null)th(A);if(m<2){c=J(a[2]);y=a[3]?H(S(a[3]()))?1:0:1;if(c<1)th(V);if(c>w)th(R)}else y=a[2]?0:1;i=-1;for(j=0;j<o.length;j+=m<2?w:1)if(!e(x=o[j])&&t(x)==t(z)){x=cp(x,z);if(y&&x>0)break;if(y?x<=0:!x)i=j;if(!y&&i>=0)break}return i<0?th(A):m<2?o[i+c-1]:i+1}
INDEX=lk(0);VLOOKUP=lk(1);MATCH=lk(2)
dv=(a,b)=>b?a/b:th(D)
pw=(a,b,z)=>isFinite(z=a||b>0?M.pow(a,b):th(b?D:U))?z:th(U)
P='5^4*4/3+3-2&1=1<=1>=1<>1<1>'
G=(m,l,o,x)=>{l=p();while((u=+P[P.indexOf(o=k[i])-1])>=m){i++;x=G(u+1);l=o=='&'?`T(S(${l}))+T(S(${x}))`:'+-*'.includes(o)?`N(S(${l}))${o}N(S(${x}))`:o=='/'?`dv(N(S(${l})),N(S(${x})))`:o=='^'?`pw(N(S(${l})),N(S(${x})))`:`cp(S(${l}),S(${x}))${o=='='?'==0':o=='<>'?'!=0':o+'0'}`}return l}
p=s=>{z=k[i++];if(z=='+'||z=='-')return z=='+'?`S(${p()})`:`-N(S(${p()}))||0`;if(z=='('){s=G(1);i++}else if(z[0]=='"')s=z;else if(k[i]=='('){s=z+'(';do i++,s+=k[i]==')'?'':`()=>${G(1)},`;while(k[i]==',');i++;s+=')'}else if(/[A-Z]\$?\d/.test(z))s=`C('${z.replace(/\$/g,'').replace(':','\',\'')}')`;else s=+z==z?z:z=='TRUE'?'!0':z=='FALSE'?'!1':'th(E)';while(k[i]=='%')s=`N(S(${s}))/100`,i++;return s}
C=(a,b,l=[],x,y,u)=>{if(!b)return[[cv(a)],1,0];u=a.charCodeAt();for(y=+a.slice(1);y<=b.slice(1);y++)for(x=u;x<=b.charCodeAt();x++)l.push(String.fromCharCode(x)+y);return[l.map(cv),x-u,1]}
cv=(a,w,v)=>{if(a in me)return me[a];if(vi[a])th('#CIRC!');vi[a]=1;try{w=cl[a];v=w==null?null:w[0]=='='?(k=w.slice(1).match(/"[^"]*"|[\w$.]+(:[\w$]+)?|<>|<=|>=|\S/g)||[],i=0,S(eval(G(1)))):w[0]=="'"?w.slice(1):w=='TRUE'||w=='FALSE'?w=='TRUE':+w==w?+w:w}catch(x){v=t(x)=='s'?x:E}vi[a]=0;return me[a]=v}
for(id of Y(I)){cl={};me={};vi={};od=[];d=I+'/'+id;o=W+'/'+id;for(l of(L(d+'/workbook.txt')+'').split('\n'))if(l){[a,w]=l.split('\t');cl[a]=w;if(w[0]=='=')od.push(a)}try{Q(o)}catch{}Z(o+'/values.txt',od.map(a=>a+'\t'+(e(v=cv(a))?v:t(v)=='s'?'"'+v+'"':v==null?0:t(v)=='b'?T(v):v||0)+'\n').join(''))}
