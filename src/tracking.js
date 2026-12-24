// Shipment tracking. SHIP is sample data: replace the lookup in track() with a call to your API.
import {$, $$, C} from './lib.js';

export function startTracking(){
const SHIP={'SHX-4471':{t:'Cleared, loading for Kampala',d:[['From','Guangzhou'],['To','Kampala'],['Cargo','1 x 40 ft, tiles'],['Due','Mon 28 Dec']],s:[['Arrived at Mombasa','15 Dec'],['Declaration filed','16 Dec'],['Inspected and released','21 Dec'],['Loading at Mombasa','23 Dec'],['Malaba border','26 Dec'],['Delivered in Kampala','28 Dec']],n:3},'SHX-3920':{t:'Waiting for airline release',d:[['From','Dubai'],['To','Nairobi'],['Cargo','214 kg, spare parts'],['Due','Thu 24 Dec']],s:[['Landed at JKIA','22 Dec'],['Declaration filed','22 Dec'],['Airline release','23 Dec'],['Out for delivery','24 Dec'],['Delivered in Nairobi','24 Dec']],n:2}};
function track(v){const k=v.trim().toUpperCase(),s=SHIP[k],B=$('#bill');if(!s){B.innerHTML='<div class="h" style="border:0"><div><b>No shipment with that reference</b><p style="margin-top:10px">Check it against your booking confirmation. References look like SHX-4471.</p></div></div>';return}
 let bars='',x=0;for(let i=0;x<148;i++){const w=1+(k.charCodeAt(i%8)*(i+3))%4;bars+=`<path d="M${x} 0h${w}v46h-${w}z"/>`;x+=w+1+(i*7)%3}
 B.innerHTML=`<div class="h"><div><span>${k}, sample shipment</span><b>${s.t}</b></div><svg viewBox="0 0 150 46" fill="${C.ink}" preserveAspectRatio="none" aria-hidden="true">${bars}</svg></div><dl>${s.d.map(a=>`<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl><ol>${s.s.map((a,i)=>`<li class="${i<s.n?'d':i==s.n?'now':''}"><span>${a[0]}</span><span>${a[1]}</span></li>`).join('')}</ol>`}
$('#tf').onsubmit=e=>{e.preventDefault();track($('#ref').value)};$$('.samples button').forEach(b=>b.onclick=()=>{$('#ref').value=b.textContent;track(b.textContent)});track('SHX-4471');

}
