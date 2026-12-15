'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const tabs=all('.tabs button');
function choose(i){
  one('#demo').dataset.theme=i;
  tabs.forEach((t,j)=>{t.setAttribute('aria-pressed',i===j);one('#'+t.getAttribute('aria-controls')).hidden=i!==j});
}
tabs.forEach((b,i)=>b.onclick=()=>choose(i));
all('article a').forEach((a,i)=>a.onclick=()=>{choose(i);tabs[i].focus({preventScroll:true})});
const records=all('.records button');
const pressed=b=>b.getAttribute('aria-pressed')==='true';
function review(){
  let left=0;
  records.forEach((b,i)=>{
    if(!pressed(b))left++;
    b.querySelector('b').textContent=pressed(b)?'완료':['기한 지남','오늘'][i]
  });
  one('#count').textContent=left+'곳';
  one('#crmout').textContent=['오늘 연락을 모두 마쳤습니다. 내일은 가온상사 차례예요.','한 곳 남았습니다. 다시 누르면 체크가 풀립니다.','위 두 곳 중 연락을 마친 곳에 체크해 보세요.'][left];
}
records.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!pressed(b));review()});
let seats=1;
function renderSeats(n){
  seats=Math.min(3,Math.max(1,n));
  one('#num').textContent=seats+'명';
  all('.seats i').forEach((s,i)=>s.classList.toggle('selected',i>=3&&i<3+seats));
  one('#minus').disabled=seats===1;
  one('#plus').disabled=seats===3;
  one('#lessonout').textContent=seats===3?'정원에 도달해 더하기 버튼이 꺼졌습니다.':'선택 후 '+(3-seats)+'자리 남습니다. 인원을 바꿔 보세요.';
}
one('#minus').onclick=()=>renderSeats(seats-1);
one('#plus').onclick=()=>renderSeats(seats+1);
renderSeats(1);
const slots=all('.slots button');
function testSlot(i){
  slots.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  const start=[780,870,900][i], conflict=start<900&&start+60>840;
  one('#planout').textContent=i<0?'시작 시각을 누르면 예상 결과가 표시됩니다.':conflict?'저장 차단 · 14:30부터 30분이 겹칩니다.':i===0?'저장 가능 · 기존 예약 시작과 동시에 끝납니다.':'저장 가능 · 기존 예약 종료와 동시에 시작합니다.';
}
slots.forEach((b,i)=>b.onclick=()=>testSlot(i));
one('#reset').onclick=()=>{records.forEach(b=>b.setAttribute('aria-pressed',false));review();renderSeats(1);testSlot(-1)};
one('#email').href+='?subject='+encodeURIComponent('클로카 스튜디오 상담 문의')+'&body='+encodeURIComponent('현재 쓰는 도구\n\n함께 사용하는 인원\n\n가장 불편한 일\n\n');
function legacy(){if(["#qa","#lens"].includes(location.hash))location.replace("lab.html"+location.hash)}
window.addEventListener("hashchange",legacy);legacy();
