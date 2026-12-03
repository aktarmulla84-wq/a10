(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var R='1';function lum(h){return parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11;}
function ds(){var c=[$('ds-c0').value,$('ds-c1').value,$('ds-c2').value],w=+$('ds-w').value;$('ds-wv').textContent=w+' px';var s='',y=54,i=0;
 s+='<rect x="0" y="0" width="200" height="300" fill="'+c[0]+'"/>';while(y<300){s+='<rect x="0" y="'+y+'" width="200" height="'+w+'" fill="'+c[i%2?2:1]+'"/>';y+=w*2.4;i++;}
 s+='<rect x="0" y="0" width="200" height="54" fill="'+c[1]+'"/><path d="M110 250c20 6 40 12 60 8v60h-60z" fill="'+c[2]+'"/>';$('ds-st').innerHTML=s;
 var r='',g=R==='1'?6:R==='2'?12:0;if(g){for(var x=40;x<150;x+=g*2)r+='<rect x="'+x+'" y="10" width="'+g+'" height="'+(R==='1'?44:300)+'" fill="rgba(0,0,0,.12)"/>';}else{for(var x2=40;x2<150;x2+=6)r+='<rect x="'+x2+'" y="10" width="3" height="44" fill="rgba(0,0,0,.12)"/>';}$('ds-rb').innerHTML=r;
 var dark=c.filter(function(x){return lum(x)<90;}).length,bright=c.filter(function(x){return lum(x)>170;}).length,t;
 if(dark>=2)t='Moody and grown-up. Pair with navy or charcoal trousers and dark leather shoes.';else if(bright>=2)t='Loud and happy! Let these be the star: keep the rest of your outfit neutral.';else t='Balanced and easy to wear. Works with denim, chinos and white trainers.';
 $('ds-p').textContent=(R==='0'?'Flat knit with a ribbed cuff. ':R==='1'?'Fine 1x1 rib through the leg. ':'Bold 2x2 rib through the leg. ')+t;}
if($('ds-w')){['ds-c0','ds-c1','ds-c2','ds-w'].forEach(function(i){$(i).addEventListener('input',ds);});[].slice.call(document.querySelectorAll('#ds-r button')).forEach(function(b){b.addEventListener('click',function(){R=b.dataset.v;[].slice.call(document.querySelectorAll('#ds-r button')).forEach(function(x){x.classList.toggle('on',x===b);});ds();});});
 var PAL=[['#FF7A45','#B79CFF','#C9F2E3'],['#1E2148','#F2C94C','#FFFFFF'],['#2F855A','#F6E05E','#E53E3E'],['#E9D8FD','#805AD5','#FBB6CE'],['#2D3748','#ED8936','#E2E8F0'],['#C53030','#FFFFFF','#2B6CB0']];
 $('ds-x').addEventListener('click',function(){var p=PAL[Math.floor(Math.random()*PAL.length)];$('ds-c0').value=p[0];$('ds-c1').value=p[1];$('ds-c2').value=p[2];$('ds-w').value=4+2*Math.floor(Math.random()*18);ds();});ds();}
var SH='trainer',AC='casual',SE='warm',HT={noshow:['No-show',232,'Hidden below the shoe for a bare-ankle look.'],ankle:['Ankle',212,'Just over the ankle bone; stops heel rubbing.'],quarter:['Quarter',196,'A touch higher for sport and active days.'],crew:['Crew',150,'Mid-calf; the most versatile height and best for stripes.'],mid:['Mid-calf',110,'Stays put under trousers, even when you sit.'],otc:['Over-the-calf',40,'No leg shows, ever. Classic with suits and boots.']};
function ht(){var k;if(SH==='loafer')k=SE==='cold'?'crew':'noshow';else if(SH==='trainer')k=AC==='sport'?'quarter':AC==='work'?'ankle':(SE==='cold'?'crew':'ankle');else if(SH==='hightop')k='crew';else if(SH==='boot')k=AC==='hike'?(SE==='cold'?'mid':'crew'):'crew';else k=AC==='work'?(SE==='cold'?'otc':'mid'):'mid';
 if(AC==='hike'&&(SH==='trainer'))k='quarter';var h=HT[k];$('ht-t').textContent=h[0];$('ht-x').textContent=h[2];$('ht-sock').setAttribute('y',h[1]);$('ht-sock').setAttribute('height',260-h[1]);
 $('ht-r').textContent=(SE==='cold'?'Go for wool or thick cotton with a 2x2 rib.':'Choose light cotton with a 1x1 rib.')+(AC==='sport'?' Look for cushioning underfoot.':'');}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});ht();});});}
if($('ht-t')){chips('ht-s',function(v){SH=v;});chips('ht-a',function(v){AC=v;});chips('ht-n',function(v){SE=v;});ht();}
})();
