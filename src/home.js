// Home page sections
import {$, $$, C, still} from './lib.js';

const park=b=>$('#rig').style.top=b.parentNode.offsetTop+3+'px';

export function buildHome(){
const STEPS=[['Papers in order','We check the invoice, packing list and transport document against each other before the cargo arrives.','office|1:1|bun-clip|Checking import documents against a checklist'],['Declaration filed','The import entry goes to the Kenya Revenue Authority online.','office|1:1|hair-tablet|Filing the customs entry online'],['Duty and levies paid','You see the calculation first, then payment is made to the government.','office|1:1|scarf-office,hair-none|Going through the duty calculation with a customer'],['Inspection','If customs or another agency wants to open the cargo, we are there with them.','port|1:1|helmet-clip,helmet-none|Inspecting cargo in an open container by torchlight'],['Release','Port or airline charges are settled and the cargo is free to leave.','port|1:1|scarf-tablet|Gate officer releasing a truck at the port exit'],['On the road','Our transport team loads and delivers, in Kenya or over the border.','road|1:1|cap-none|Truck leaving the port for delivery']];
$('#shots').innerHTML=STEPS.map((s,i)=>`<figure class="ph${i?'':' on'}" data-id="step-${i+1}" data-p="${s[2]}"></figure>`).join('');
$('#steps').innerHTML=`<svg id="rig" viewBox="0 0 26 62" aria-hidden="true"><path fill="${C.red}" d="M1 0h24v42H1z"/><path fill="#000" opacity=".16" d="M5 3h2v36H5zm5 0h2v36h-2zm5 0h2v36h-2zm5 0h2v36h-2z"/><path fill="#fff" d="M3 44h20v13q0 5-5 5H8q-5 0-5-5z"/><path fill="${C.sky}" d="M5 52h16v5H5z"/></svg>`+STEPS.map((s,i)=>`<li><button aria-expanded="${!i}"><b>${s[0]}</b><span><i>${s[1]}</i></span></button></li>`).join('');
const sb=$$('#steps button');
sb.forEach((b,i)=>b.onclick=()=>{sb.forEach(o=>o.setAttribute('aria-expanded',o==b));$$('#shots .ph').forEach((p,j)=>p.classList.toggle('on',i==j));park(b);setTimeout(()=>park(b),420)});
const mini=`<svg viewBox="0 0 74 30" aria-hidden="true"><path fill="${C.sun}" d="M0 2h50v21H0z"/><path fill="#000" opacity=".14" d="M6 4h3v17H6zm9 0h3v17h-3zm9 0h3v17h-3zm9 0h3v17h-3zm9 0h3v17h-3z"/><path fill="#fff" d="M52 5h11q4 0 6 6l3 6v7H52z"/><path fill="${C.sky}" d="M57 8h6q3 0 4 7H57z"/><g fill="#fff" stroke="${C.ink}" stroke-width="3"><circle cx="10" cy="25" r="3.500"/><circle cx="20" cy="25" r="3.500"/><circle cx="58" cy="25" r="3.500"/><circle cx="68" cy="25" r="3.500"/></g></svg>`;
$('#km').innerHTML=[['Nairobi',482],['Malaba',927],['Kampala',1170],['Kigali',1650],['Bujumbura',1957]].map(([n,k])=>`<div class="km"><b>${n}</b><div><i style="width:${k/19.57}%">${mini}</i></div><em>${k.toLocaleString('en')} km</em></div>`).join('');
$('#reel').innerHTML=[['Declarations','Prepares and files your entry.','office|3:4|bun-tablet|Declarations officer reviewing an entry by the window'],['Port operations','Meets the ship and follows the container out.','port|3:4|helmet-clip|Port operations lead radioing the crane on the quay'],['Airside','Collects air cargo as soon as it is released.','air|3:4|scarf-tablet|Airside coordinator watching a pallet go into a freighter'],['Warehouse','Counts, checks and repacks.','store|3:4|cap-box|Warehouse supervisor walking the racking aisles'],['Drivers','Bring it home, in Kenya and beyond.','road|3:4|cap-none|Long-distance driver checking a tyre at a fuel stop'],['Customer desk','Picks up when you call.','office|3:4|hair-none|Customer service agent handing a receipt across the counter']].map((r,i)=>`<article><figure class="ph" data-id="crew-${i+1}" data-p="${r[2]}"></figure><h3>${r[0]}</h3><p>${r[1]}</p></article>`).join('');
const reel=$('#reel'),mv=d=>reel.scrollBy({left:d*348,behavior:still?'auto':'smooth'});$('#rp').onclick=()=>mv(-1);$('#rn').onclick=()=>mv(1);reel.onkeydown=e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();mv(e.key=='ArrowRight'?1:-1)}};
}

export function startHome(){
const doors=$$('.door');doors.forEach(d=>$('button',d).onclick=()=>{doors.forEach(o=>{o.classList.toggle('on',o==d);$('button',o).setAttribute('aria-expanded',o==d)});$('.lnk',d).focus({preventScroll:true})});

park($('#steps [aria-expanded=true]'));addEventListener('resize',()=>park($('#steps [aria-expanded=true]')));document.fonts?.ready.then(()=>park($('#steps [aria-expanded=true]')));
}
