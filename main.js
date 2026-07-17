// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── Scroll reveal ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── Nav shadow on scroll ──
window.addEventListener('scroll', () => {
  document.getElementById('nav').style.boxShadow =
    window.scrollY > 30 ? '0 2px 20px rgba(21,87,192,0.13)' : '0 1px 12px rgba(21,87,192,0.07)';
});

// ── Logo loader — local files only, hides on failure ──
const logos = [
  // Hero cert logos
  ['hlogo-jaguar',    ['logos/jaguar-logo.png']],
  ['hlogo-landrover', ['logos/land-rover-logo.png']],
  ['hlogo-alfa',      ['logos/alfa-logo.png']],
  ['hlogo-maserati',  ['logos/maserati-logo.png']],
  ['hlogo-kia',       ['logos/kia-logo.jpg']],
  ['hlogo-jeep',      ['logos/jeep-logo.png']],
  // Manufacturer carousel
  ['logo-jaguar',    ['logos/jaguar-logo.png']],
  ['logo-landrover', ['logos/land-rover-logo.png']],
  ['logo-hyundai',   ['logos/hyundai-logo.png']],
  ['logo-genesis',   ['logos/genesis-logo.jpg']],
  ['logo-kia',       ['logos/kia-logo.jpg']],
  ['logo-infiniti',  ['logos/Infiniti-logo.jpg']],
  ['logo-nissan',    ['logos/nissan-logo.png']],
  ['logo-gm',        ['logos/gm-logo.png']],
  ['logo-dodge',     ['logos/dodge-logo.png']],
  ['logo-jeep',      ['logos/jeep-logo.png']],
  ['logo-chrysler',  ['logos/chrysler-logo.png']],
  ['logo-ram',       ['logos/ram-logo.jpg']],
  ['logo-alfa',      ['logos/alfa-logo.png']],
  ['logo-maserati',  ['logos/maserati-logo.png']],
  ['logo-fiat',      ['logos/fiat-logo.png']],
];

function tryLoad(el, sources, idx) {
  if (idx >= sources.length) {
    // All sources failed — hide the img, name label is enough
    el.style.display = 'none';
    return;
  }
  el.onerror = () => tryLoad(el, sources, idx + 1);
  el.src = sources[idx];
}

logos.forEach(([id, sources]) => {
  const el = document.getElementById(id);
  if (el) tryLoad(el, sources, 0);
});

// ── Duplicate carousel items for seamless loop ──
// (do this after logos are assigned so clones inherit the src)
function duplicateTrack(trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const original = Array.from(track.children);
  original.forEach(card => {
    const clone = card.cloneNode(true);
    // Clone img src from original (logo loader already set it)
    const origImg = card.querySelector('img');
    const cloneImg = clone.querySelector('img');
    if (origImg && cloneImg) {
      cloneImg.src = origImg.src;
      cloneImg.onerror = null;
    }
    track.appendChild(clone);
  });
}

// Wait a tick so logo src attributes are set before cloning
setTimeout(() => {
  duplicateTrack('mfr-track');
  duplicateTrack('rev-track');
}, 100);