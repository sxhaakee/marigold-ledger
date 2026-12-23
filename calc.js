// 2027 figures: IRS Rev. Proc. 2026-35 (brackets, standard deduction); SSA wage base $192,300.
const T27={single:{sd:16600,b:[[0,.10],[12800,.12],[52025,.22],[109125,.24],[208325,.32],[264550,.35],[661375,.37]],am:200000},
joint:{sd:33200,b:[[0,.10],[25600,.12],[104050,.22],[218250,.24],[416650,.32],[529100,.35],[793650,.37]],am:250000},
hoh:{sd:24925,b:[[0,.10],[18250,.12],[69650,.22],[109100,.24],[208300,.32],[264550,.35],[661350,.37]],am:200000}};
const WAGE_BASE=192300;
function incomeTax(ti,s){const b=T27[s].b;let t=0;for(let i=0;i<b.length;i++){const hi=i+1<b.length?b[i+1][0]:Infinity;if(ti>b[i][0])t+=(Math.min(ti,hi)-b[i][0])*b[i][1]}return t}
function setAside({profit,wages=0,status='single',state=0}){profit=Math.max(0,profit);wages=Math.max(0,wages);
 const base=profit*.9235>=400?profit*.9235:0,ss=Math.min(base,Math.max(0,WAGE_BASE-wages))*.124,med=base*.029,se=ss+med;
 const am=T27[status].am,addl=(Math.max(0,base+wages-am)-Math.max(0,wages-am))*.009;
 const sd=T27[status].sd,fed=incomeTax(Math.max(0,wages+profit-se/2-sd),status)-incomeTax(Math.max(0,wages-sd),status);
 const st=Math.max(0,profit-se/2)*state,total=se+addl+fed+st;return{se:se+addl,fed,state:st,total,pct:profit?total/profit:0,quarter:total/4}}
function mileage({h1=0,h2=0,rate=0}){const a=h1*.725,b=h2*.76;return{a,b,total:a+b,saved:(a+b)*rate,miles:h1+h2}}
function payoff(debts,extra,method){let d=debts.filter(x=>x.bal>0).map(x=>({...x}));if(!d.length)return{months:0,interest:0};
 const budget=d.reduce((s,x)=>s+x.min,0)+extra;let m=0,interest=0;
 while(d.some(x=>x.bal>.005)){if(++m>600)return null;let left=budget;
  for(const x of d)if(x.bal>0){const i=x.bal*x.apr/1200;x.bal+=i;interest+=i}
  for(const x of d){const p=Math.min(x.bal,x.min);x.bal-=p;left-=p}
  const o=d.filter(x=>x.bal>.005).sort((p,q)=>method==='snowball'?p.bal-q.bal:q.apr-p.apr);
  for(const x of o){const p=Math.min(x.bal,left);x.bal-=p;left-=p;if(left<=.005)break}}
 return{months:m,interest}}
function split(t){return{needs:t*.5,wants:t*.3,save:t*.2}}
if(typeof module!=='undefined')module.exports={incomeTax,setAside,mileage,payoff,split};
else{window.$n=id=>{const v=parseFloat(String(document.getElementById(id).value).replace(/[$,\s]/g,''));return isFinite(v)&&v>0?v:0};
window.usd=n=>'$'+Math.round(n).toLocaleString('en-US');window.put=(id,v)=>{document.getElementById(id).textContent=v};
window.live=f=>{document.querySelector('.tool').addEventListener('input',f);f()}}
// New Year price: NEWYEAR is 30% off until Jan 15, 11:59 PM Pacific. After that the page falls back to normal prices and links.
if(typeof window!=='undefined'){const SALE=Date.now()<Date.parse('2027-01-16T07:59:59Z'),L='https://marigoldledger.gumroad.com/l/';
window.money=p=>{const v=SALE?p*.7:p;return '$'+(Number.isInteger(v)?v:v.toFixed(2))};
window.price=r=>{(r||document).querySelectorAll('[data-slug]').forEach(a=>{a.href=L+a.dataset.slug+(SALE?'/NEWYEAR':'')});(r||document).querySelectorAll('[data-price]').forEach(e=>{e.textContent=money(+e.dataset.price)});(r||document).querySelectorAll('[data-was]').forEach(e=>{e.hidden=!SALE;})};
price();const d=document.querySelector('.deal');if(d)d.hidden=!SALE}
