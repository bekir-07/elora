(function(){
var d=document,r=d.documentElement,k='elora-tema',t=null,$=function(i){return d.getElementById(i)};
try{t=localStorage.getItem(k)}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
r.dataset.theme=t;
if($('tema'))$('tema').onclick=function(){t=t==='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem(k,t)}catch(e){}};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
d.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*.12+'s';io.observe(el)});
d.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-b.left+'px');c.style.setProperty('--y',e.clientY-b.top+'px')})});
var tl=$('tilt');if(tl)addEventListener('pointermove',function(e){if(innerWidth<900)return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;tl.style.transform='perspective(900px) rotateY('+x*8+'deg) rotateX('+-y*6+'deg)'});
var fab=$('fab'),rd=$('randevu');if(fab)addEventListener('scroll',function(){fab.style.display=rd&&rd.getBoundingClientRect().top<innerHeight*.6?'none':'block'});
/* DİKKAT: Numarayı kendi WhatsApp numaranızla değiştirin (başında + olmadan, ülke koduyla) */
var NO='905000000000';
function wa(m){open('https://wa.me/'+NO+'?text='+encodeURIComponent(m),'_blank','noopener')}
d.querySelectorAll('[data-wa]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();wa('Merhaba ÉLORA Beauty Center, '+a.dataset.wa+' hakkında randevu almak istiyorum.')})});
d.querySelectorAll('[data-pk]').forEach(function(a){a.addEventListener('click',function(){if($('hz'))$('hz').value=a.dataset.pk})});
var tr=$('tr'),g=$('gonder');if(tr)tr.min=new Date().toISOString().slice(0,10);
if(g)g.onclick=function(){var ad=$('ad').value.trim(),h=$('hata');
if(!ad||!tr.value){h.textContent='Lütfen adınızı ve tarihi girin.';return}h.textContent='';
var p=tr.value.split('-'),n=$('nt').value.trim();
wa('Merhaba ÉLORA Beauty Center, randevu almak istiyorum.\nAd: '+ad+'\nHizmet: '+$('hz').value+'\nTarih: '+p[2]+'.'+p[1]+'.'+p[0]+'\nSaat: '+$('sa').value+(n?'\nNot: '+n:''))};
})();
