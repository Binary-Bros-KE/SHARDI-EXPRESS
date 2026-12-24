// Tools on the service pages and the quote form
import {$, $$, C} from './lib.js';
import {truck} from './scenes.js';

export function startDocs(){
const DOC=[['Commercial invoice','From your supplier, with a true value for the goods'],['Packing list','What is in each carton, with weights'],['Bill of lading','Issued by the shipping line',0],['Air waybill','Issued by the airline or forwarder',1],['Import Declaration Form','Applied for before the goods are shipped. We can lodge it for you'],['Advance Cargo Declaration reference','Your exporter gets this from KRA when the cargo is loaded',0],['Certificate of Conformity','Only for regulated products, issued before shipping'],['Permits','Only for some goods, such as food, plants and medicines']];
const ticked=new Set(['Commercial invoice']);let mode=0;
function docs(){const l=DOC.filter(d=>d[2]===undefined||d[2]==mode);$('#docs').innerHTML=l.map((d,i)=>`<li><label><input type="checkbox" data-d="${d[0]}"${ticked.has(d[0])?' checked':''}><span><b>${d[0]}</b><small>${d[1]}</small></span></label></li>`).join('');cnt()}
function cnt(){const l=$$('#docs input'),n=l.filter(i=>i.checked).length;$('#dcount').textContent=n==l.length?'That is everything. You are ready to file.':`${n} of ${l.length} ready`}
$('#docs').onchange=e=>{const d=e.target.dataset.d;e.target.checked?ticked.add(d):ticked.delete(d);cnt()};
$$('#dmode button').forEach((b,i)=>b.onclick=()=>{mode=i;$$('#dmode button').forEach(o=>o.setAttribute('aria-pressed',o==b));docs()});docs();
}

export function startCalc(){
const num=i=>Math.max(0,+$(i).value||0),fm=(n,d=0)=>n.toLocaleString('en',{maximumFractionDigits:d});
function calc(){const v=num('#cl')*num('#cw')*num('#ch')*num('#cq'),m=v/1e6,air=Math.max(v/6000,num('#ck')*num('#cq'));$('#cout').innerHTML=`<div><b>${fm(m,2)} m³</b><span>total volume</span></div><div><b>${fm(air)} kg</b><span>chargeable by air</span></div><div><b>${fm(m/33.2*100)}%</b><span>of a 20 ft container</span></div>`}
$('#calc').oninput=calc;$('#calc').onsubmit=e=>e.preventDefault();calc();
}

export function startLoads(){
const LD=[['A few pallets','Light truck, up to about 3 tonnes','Quick to load and easy to get into town. Suited to shops and offices.',120,C.sky],['A full shop order','Medium truck, up to about 10 tonnes','Closed body for cartons, bags and mixed goods.',220,C.indigo],['20 ft container','Truck with a 20 ft trailer','For dense cargo such as tiles, steel and grain.',290,C.red],['40 ft container','Truck with a 40 ft trailer','For high-volume cargo such as furniture, textiles and electronics.',470,C.sun]];
$('#loads').innerHTML=LD.map(l=>`<button>${l[0]}</button>`).join('');const lb=$$('#loads button');
function lorry(i){const l=LD[i],s=l[3]<150?1.1:1.12;lb.forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('#lorry').innerHTML=`<path fill="${C.ink}" d="M0 178h720v5H0z"/>`+truck(20,178,s,l[4],l[3]);$('#lname').textContent=l[1];$('#ltxt').textContent=l[2]+' Exact limits are confirmed when you book.'}
lb.forEach((b,i)=>b.onclick=()=>lorry(i));lorry(3);
}

// TODO: post to a real endpoint. Nothing is sent yet.
export function startQuote(){
$('#quote').onsubmit=e=>{e.preventDefault();const d=$('#done'),n=$('#qname').value.trim();$('h3',d).textContent=`Thank you, ${n}`;$('p',d).textContent=`On the live site your ${$('[name=svc]:checked').value.toLowerCase()} request goes straight to the quotes desk. This is a prototype, so nothing was sent.`;d.hidden=false;e.target.reset();d.focus()};

}
