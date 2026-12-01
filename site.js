const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-nav');
function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');menu.hidden=!open});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus()}});
const rail=document.querySelector('.video-rail');
const previous=document.querySelector('[data-direction="previous"]');
const next=document.querySelector('[data-direction="next"]');
function updateRail(){const overflow=rail.scrollWidth>rail.clientWidth+2;previous.parentElement.hidden=!overflow;previous.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
function moveRail(direction){const card=rail.querySelector('.video-card');const amount=card.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap);rail.scrollBy({left:direction*amount,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
previous.addEventListener('click',()=>moveRail(-1));next.addEventListener('click',()=>moveRail(1));
rail.addEventListener('scroll',updateRail,{passive:true});window.addEventListener('resize',updateRail);updateRail();
const form=document.querySelector('#contact-form');
form.addEventListener('submit',async e=>{e.preventDefault();const data=new FormData(form);const message=`Olá, Lucas! Sou ${String(data.get('name')).trim()}.\nMarca/projeto: ${String(data.get('company')).trim()||'A definir'}\nFormato: ${data.get('service')}\n\n${String(data.get('message')).trim()}`;const status=document.querySelector('#form-status');const result=document.querySelector('#copy-result');let copied=false;try{await navigator.clipboard.writeText(message);copied=true}catch{const temp=document.createElement('textarea');temp.value=message;temp.style.position='fixed';temp.style.opacity='0';document.body.appendChild(temp);temp.select();try{copied=document.execCommand('copy')}catch{}temp.remove()}result.textContent=message;result.hidden=false;status.textContent=copied?'Mensagem copiada. Cole no seu canal de contato com Lucas.':'Mensagem pronta abaixo. Selecione o texto para copiar.'});

const portfolioVideos=[...document.querySelectorAll('.portfolio-video video')];
portfolioVideos.forEach(video=>{const button=video.parentElement.querySelector('.video-play');button.addEventListener('click',async()=>{try{await video.play()}catch{video.controls=true;button.hidden=true}});video.addEventListener('play',()=>{portfolioVideos.forEach(other=>{if(other!==video)other.pause()});button.hidden=true});video.addEventListener('pause',()=>{button.hidden=false});video.addEventListener('ended',()=>{button.hidden=false});});
