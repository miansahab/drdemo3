(function(){
'use strict';

/* ================================================================
   BOOKING URL — replace with actual booking link before launch
   ================================================================ */
var BOOKING = 'https://example.optimantra.com/booking-placeholder';

/* Wire all CTAs */
['book-now','eval-cta-el','final-cta-btn-el','nav-cta-el','mob-cta-el'].forEach(function(id){
  var el = document.getElementById(id);
  if(!el || el.tagName !== 'A') return;
  el.href = BOOKING; el.target = '_blank'; el.rel = 'noopener noreferrer';
});

/* ================================================================
   STICKY HEADER
   ================================================================ */
var hdr = document.getElementById('hdr');
function tickHeader(){ hdr.classList.toggle('is-scrolled', window.scrollY > 52); }
window.addEventListener('scroll', tickHeader, {passive:true}); tickHeader();

/* ================================================================
   MOBILE NAV
   ================================================================ */
var hmb = document.getElementById('hmb'), drw = document.getElementById('drw'), menuOpen = false, lastFocus = null;
var menuLinks = drw ? Array.prototype.slice.call(drw.querySelectorAll('a')) : [];
function openMenu(){
  if(!hmb || !drw) return;
  menuOpen = true; lastFocus = document.activeElement;
  hmb.classList.add('open'); drw.classList.add('open');
  document.body.classList.add('menu-open');
  hmb.setAttribute('aria-expanded','true'); hmb.setAttribute('aria-label','Close menu');
  drw.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden';
  window.setTimeout(function(){ if(menuLinks[0]) menuLinks[0].focus({preventScroll:true}); }, 120);
}
function closeMenu(returnFocus){
  if(!hmb || !drw) return;
  menuOpen = false;
  hmb.classList.remove('open'); drw.classList.remove('open');
  document.body.classList.remove('menu-open');
  hmb.setAttribute('aria-expanded','false'); hmb.setAttribute('aria-label','Open menu');
  drw.setAttribute('aria-hidden','true'); document.body.style.overflow = '';
  if(returnFocus !== false && lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({preventScroll:true});
}
if(hmb && drw){
  hmb.addEventListener('click', function(){ menuOpen ? closeMenu(true) : openMenu(); });
  menuLinks.forEach(function(a){ a.addEventListener('click', function(){ closeMenu(false); }); });
  document.addEventListener('keydown', function(e){
    if(!menuOpen) return;
    if(e.key === 'Escape'){ closeMenu(true); return; }
    if(e.key !== 'Tab') return;
    var focusables = [hmb].concat(menuLinks).filter(function(el){ return el && el.offsetParent !== null; });
    if(!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  });
}

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
var reveals = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(ents){
    ents.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.08, rootMargin:'0px 0px -32px 0px'});
  reveals.forEach(function(el){ io.observe(el); });
} else { reveals.forEach(function(el){ el.classList.add('in'); }); }

/* ================================================================
   LAZY IMAGE LOADING with graceful fallback
   ================================================================ */
var PEXELS_IMAGES = [
  { id:'hero-bg-img', src:'https://images.pexels.com/photos/5163854/pexels-photo-5163854.jpeg?auto=compress&cs=tinysrgb&w=1800&h=1100&fit=crop' },
  { id:'clin-img-1', src:'https://images.pexels.com/photos/8417532/pexels-photo-8417532.jpeg?auto=compress&cs=tinysrgb&w=750&h=1000&fit=crop' },
  { id:'clin-img-3', src:'https://images.pexels.com/photos/7242889/pexels-photo-7242889.jpeg?auto=compress&cs=tinysrgb&w=750&h=1000&fit=crop' },
  { id:'sol-img-1', src:'images/solution-performance-stock.jpg' },
  { id:'sol-img-2', src:'images/solution-clinical-stock.jpg' },
  { id:'final-img', src:'images/final-performance-stock.jpg' },
  { id:'prob-img-1', src:'images/program-photo-1.jpg' }
];

PEXELS_IMAGES.forEach(function(item, idx){
  setTimeout(function(){
    var img = document.getElementById(item.id);
    if(!img) return;
    var probe = new Image();
    probe.onload = function(){
      img.src = item.src;
      img.style.transition = 'opacity .6s ease';
    };
    probe.onerror = function(){
      // graceful fail — element keeps its existing src or gradient bg
    };
    probe.src = item.src;
  }, 60 + idx * 100);
});

/* ================================================================
   FOOTER YEAR
   ================================================================ */
var yrEl = document.getElementById('yr');
if(yrEl) yrEl.textContent = new Date().getFullYear();

})();
