const touch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (touch) document.body.classList.add('touch');

// ---------- Settings ----------
const CS = 16, H = 64, SEA = 32;      // chunk size (fixed at 16), world height, sand/beach level
const RD = touch ? 4 : 7;             // render distance in chunks
