// -------- Smooth scrolling (Lenis) ----------
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
function raf(time){ lenis.raf(time); requestAnimationFrame(raf) }
requestAnimationFrame(raf);

// Update current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav (very simple)
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle){
  toggle.addEventListener('click', () => {
    const open = nav.style.display === 'flex';
    nav.style.display = open ? 'none' : 'flex';
    toggle.setAttribute('aria-expanded', String(!open));
  });
}

// -------- GSAP Scroll Animations ------------
gsap.registerPlugin(ScrollTrigger);

// Hero soft parallax
document.querySelectorAll('[data-parallax]').forEach((section) => {
  const img = section.querySelector('img');
  if(!img) return;
  gsap.to(img, {
    scale: 1.12,
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
});

// Reveal on scroll (cards, headers)
gsap.utils.toArray('[data-reveal]').forEach((el) => {
  gsap.fromTo(el,
    { y: 16, autoAlpha: 0 },
    {
      y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

// Horizontal storytelling section
(function(){
  const pin = document.querySelector('.horiz-pin');
  const track = document.querySelector('.horiz-track');
  if(!pin || !track) return;

  const cards = gsap.utils.toArray('.profile-card');
  // total width to scroll = (card width * count + gaps) - viewport width
  let totalWidth;

  function setWidths(){
    const cardWidth = cards[0].offsetWidth;
    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || 32);
    totalWidth = (cardWidth * cards.length) + (gap * (cards.length - 1));
  }
  setWidths();
  window.addEventListener('resize', setWidths);

  gsap.to(track, {
    x: () => -(totalWidth - window.innerWidth + (window.innerWidth * 0.10)), // allow some breathing room
    ease: 'none',
    scrollTrigger: {
      trigger: pin,
      start: 'top top+=64', // under sticky header
      end: () => `+=${totalWidth}`,
      scrub: true,
      pin: true,
      anticipatePin: 1
    }
  });
})();

// IntersectionObserver fallback for [data-reveal] if JS disabled for GSAP (optional)
if (!window.gsap){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('revealed') }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach(el=> io.observe(el));
}

// Basic “Add to cart” demo (replace with real cart)
document.querySelectorAll('.card .add').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    btn.textContent = 'Added ✓';
    setTimeout(()=> btn.textContent = 'Add to cart', 1400);
  });
});
