// Lazy-load and autoplay the short videos only when on screen
(function(){var v=document.querySelectorAll('video[data-src]');if(!('IntersectionObserver' in window)){v.forEach(function(x){x.src=x.dataset.src;x.controls=true});return}
var o=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;if(e.isIntersecting){if(!x.src)x.src=x.dataset.src;var p=x.play();if(p&&p.catch)p.catch(function(){})}else if(x.src){x.pause()}})},{threshold:.25});v.forEach(function(x){o.observe(x)})})();

// Hero parallax: layers drift at different speeds for depth
(function(){var hero=document.querySelector('.hero');if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var els=[].slice.call(hero.querySelectorAll('[data-px]')),t=false;
function run(){t=false;var y=Math.max(0,Math.min(scrollY,hero.offsetHeight+200));
els.forEach(function(e){var k=parseFloat(e.dataset.px),s=e.classList.contains('me')?1+y*0.00018:1;e.style.transform='translate3d(0,'+(y*k).toFixed(1)+'px,0) scale('+s.toFixed(4)+')'})}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(run)}},{passive:true});run()})();
