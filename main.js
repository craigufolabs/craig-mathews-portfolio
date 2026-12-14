// Lazy-load and autoplay the short videos only when on screen
(function(){var v=document.querySelectorAll('video[data-src]');if(!('IntersectionObserver' in window)){v.forEach(function(x){x.src=x.dataset.src;x.controls=true});return}
var o=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;if(e.isIntersecting){if(!x.src)x.src=x.dataset.src;var p=x.play();if(p&&p.catch)p.catch(function(){})}else if(x.src){x.pause()}})},{threshold:.25});v.forEach(function(x){o.observe(x)})})();
