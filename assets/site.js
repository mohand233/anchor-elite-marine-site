(function(){
var d=document,$=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))};
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// mobile menu
var b=$('#burger'),n=$('#nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});$$('a',n).forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open')})})}
// language menu close on outside click
d.addEventListener('click',function(e){var l=$('.ae-lang');if(l&&l.open&&!l.contains(e.target))l.open=false});
// scroll progress ("mooring line")
var p=$('#prog');function sp(){var h=d.documentElement;var m=h.scrollHeight-h.clientHeight;if(p)p.style.width=(m>0?h.scrollTop/m*100:0)+'%'}
addEventListener('scroll',sp,{passive:true});sp();
// reveal
var rv=$$('.rv');
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(x){io.observe(x)})}else{rv.forEach(function(x){x.classList.add('in')})}
// counters
$$('.ae-stat b[data-n]').forEach(function(el){var t=+el.getAttribute('data-n');if(rm||!('IntersectionObserver' in window))return;el.textContent='0+';
 var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var s=null;(function f(ts){s=s||ts;var k=Math.min((ts-s)/1200,1);el.textContent=Math.round(t*(1-Math.pow(1-k,3)))+'+';if(k<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.6});o.observe(el)});
// chart room dial
var dial=$('#dial');
if(dial){var nodes=$$('.node',dial),panel=$('#panel'),needle=$('#needle');
 var cur=0;
 function sel(i,user){var nd=nodes[i];nodes.forEach(function(x){x.classList.remove('on')});nd.classList.add('on');cur=i;
  needle.style.setProperty('--na',nd.style.getPropertyValue('--a'));
  $('#p-img').src=nd.dataset.img;$('#p-b').textContent=nd.dataset.b;$('#p-n').textContent=('0'+(i+1)).slice(-2);$('#p-t').textContent=nd.dataset.t;$('#p-d').textContent=nd.dataset.d;$('#p-a').href=nd.dataset.href;var ct=$('#c-t');if(ct){ct.textContent=nd.dataset.t;$('#c-n').textContent=('0'+(i+1)).slice(-2)}
  panel.classList.remove('sw');void panel.offsetWidth;panel.classList.add('sw')}
 nodes.forEach(function(nd,i){nd.addEventListener('click',function(){sel(i,1);auto=false});nd.addEventListener('mouseenter',function(){if(!touch){sel(i,1);auto=false}})});
 var touch=window.matchMedia&&matchMedia('(hover:none)').matches;var auto=!rm&&!touch,vis=true;
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(dial);
 setInterval(function(){if(auto&&vis)sel((cur+1)%nodes.length)},4200);
 dial.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){sel((cur+1)%nodes.length);nodes[cur].focus();auto=false;e.preventDefault()}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){sel((cur+nodes.length-1)%nodes.length);nodes[cur].focus();auto=false;e.preventDefault()}});
 var cap=$('#cap');if(cap)cap.addEventListener('click',function(){panel.scrollIntoView({behavior:'smooth',block:'start'})});
 sel(0)}
// form -> WhatsApp / email (no backend needed)
var f=$('#form');
if(f){var note=$('#form-note');
 function compose(){var g=function(n){return (f.elements[n]&&f.elements[n].value||'').trim()},D=f.dataset;
  var svc=$$('input[name=svc]:checked',f).map(function(x){return x.value});
  var name=(g('fn')+' '+g('ln')).trim();if(!name||!g('msg')){note.textContent=D.need;note.classList.add('bad');return null}
  note.classList.remove('bad');
  var L=[D.hello,'',D.ln+': '+name];if(svc.length)L.push(D.li+': '+svc.join(', '));if(g('em'))L.push('Email: '+g('em'));if(g('ph'))L.push('Tel: '+g('ph'));L.push('',g('msg'));return L.join('\n')}
 $('#send-wa').addEventListener('click',function(){var t=compose();if(!t)return;note.textContent=f.dataset.ok;window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(t),'_blank','noopener')});
 $('#send-mail').addEventListener('click',function(){var t=compose();if(!t)return;var D=f.dataset;note.textContent=D.ok;location.href='mailto:'+D.mail1+'?cc='+D.mail2+'&subject='+encodeURIComponent(D.subject)+'&body='+encodeURIComponent(t)})}
})();
