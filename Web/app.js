'use strict';
const el = id => document.getElementById(id);
const names = new Intl.DisplayNames(['en'],{type:'region'});
const codes = 'AE AR AT AU BE BR CA CH CL CO CZ DE DK EG ES FI FR GB GR HK HU ID IE IL IN IS IT JP KE KR LT LU MX MY NA NG NL NO NZ PE PH PL PT QA RO SA SE SG TH TR TW UA US VN ZA'.split(' ');
const add = code => el('target').add(new Option(names.of(code),code));
codes.sort((a,b)=>names.of(a).localeCompare(names.of(b))).forEach(add);
let current=null, saved=null, visible=false,checkedAt=0;
function compare(){
  const target=el('target').value;
  const match=el('match'),comparison=el('comparison');
  match.dataset.status=comparison.dataset.status='';
  if(!target)match.textContent='Waiting for a location';
  else if(!current?.country)match.textContent='No current country result';
  else{
    const same=current.country===target;
    match.dataset.status=same?'yes':'no';
    match.textContent=same?'Country matches '+names.of(target):'Expected '+names.of(target)+' · detected '+names.of(current.country);
  }
  el('clear').hidden=!saved;
  if(!saved)comparison.textContent='No route saved in this tab';
  else if(!current)comparison.textContent='Saved route kept · check again';
  else if(saved===current)comparison.textContent='Route saved · check again after switching';
  else if(saved.family!==current.family) comparison.textContent='Address family changed. Compare using the same IP version.';
  else comparison.textContent=saved.ip===current.ip?'Public address unchanged':'Public address changed';
}
function display(){
  el('reveal').hidden=!current;
  el('reveal').textContent=visible?'Hide':'Show';
  el('ip').textContent=current?'IPv'+current.family+'  ·  '+(visible?current.ip:'Address hidden'):'';
}
async function check(){
  if(el('check').disabled)return;
  visible=false;current=null;checkedAt=0;
  el('save').disabled=el('check').disabled=true;
  el('country').textContent='Checking…';el('stamp').textContent='';
  compare();display();
  try{
    const response=await fetch('/api/route',{cache:'no-store',signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error();
    const x=await response.json();
    if(!x.ip||![4,6].includes(x.family))throw Error();
    if(x.country && !Array.from(el('target').options).some(o=>o.value===x.country))add(x.country);
    el('country').textContent=x.country?names.of(x.country):'Country unknown';
    checkedAt=Date.now();
    el('stamp').textContent='Checked at '+new Date().toLocaleTimeString();
    current=x;el('save').disabled=false;
  }catch{
    el('country').textContent='Check failed';el('stamp').textContent='Check your connection and retry.';
  }finally{el('check').disabled=false;display();compare()}
}
el('check').onclick=check;
el('reveal').onclick=()=>{visible=!visible;display()};
el('save').onclick=()=>{if(current){saved=current;compare()}};
el('target').onchange=compare;
el('clear').onclick=()=>{saved=null;compare()};
el('guide').onclick=()=>el('help').showModal();
el('close').onclick=()=>el('help').close();
document.addEventListener('visibilitychange',()=>{if(document.hidden){visible=false;display()}else if(Date.now()-checkedAt>1500)check()});
check();
