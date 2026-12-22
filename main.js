const get=id=>document.getElementById(id)
get('petals').innerHTML=Array.from({length:12},(_,i)=>'<rect x="45" y="0" width="10" height="51" transform="rotate('+i*30+' 50 50)"/>').join('')
function clock(){get('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST'}
clock();setInterval(clock,15000)
const filters=document.querySelectorAll('.filters button')
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelectorAll('.project').forEach(p=>p.hidden=b.dataset.type!=='all'&&!p.classList.contains(b.dataset.type))
})
const series=[
[['16af','Heavyweight tee'],['23c1','Wide leg denim'],['4821','Raised print detail']],
[['5b35','The Daily Serum'],['a492','Drop by Drop'],['13f7','The Daily Ritual']],
[['7579','Life by the lake'],['dd74','Wake to the lake'],['0d2d','The Sunset Terrace']]]
const modal=document.querySelector('dialog')
let current,n,start
function show(delta){
 n=(n+delta+3)%3
 const [file,title]=current[n]
 get('slide').src='assets/'+file+'.webp'
 get('slide').alt=title+' campaign poster'
 get('counter').textContent=(n+1)+' / 3'
 get('caption').textContent=title+' · AI-assisted concept'
}
document.querySelectorAll('.design').forEach(btn=>btn.onclick=()=>{
 current=series[btn.dataset.id];n=0;get('title').textContent=btn.querySelector('strong').textContent;show(0);modal.showModal()
})
get('close').onclick=()=>modal.close()
get('prev').onclick=()=>show(-1)
get('next').onclick=()=>show(1)
modal.onkeydown=e=>{if(e.key==='ArrowRight')show(1);if(e.key==='ArrowLeft')show(-1)}
modal.ontouchstart=e=>start=e.touches[0].clientX
modal.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>54)show(dx<0?1:-1)}
