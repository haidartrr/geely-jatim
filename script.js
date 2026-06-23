/* ── Navbar scroll ──────────────────────── */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ── Hamburger / mobile menu ────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');

hamburger.addEventListener('click', () => { mobileMenu.classList.add('open'); });
mobileClose.addEventListener('click', closeMobileMenu);
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

document.querySelectorAll('.mobile-menu a').forEach(anchor => {
  anchor.addEventListener('click', event => {
    // Allow external page navigation
    const href = anchor.getAttribute('href');
    if (href && !href.startsWith('#') && !anchor.hasAttribute('data-model')) {
      return; // Let the browser handle navigation
    }
    
    event.preventDefault();
    closeMobileMenu();
  });
});

/* ── Nav link active state ──────────────── */
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', e => {

    document.querySelectorAll('.nav-links a').forEach(l => {
      l.classList.remove('active');
    });

    a.classList.add('active');
  });
});

/* Dropdown / model quick links (desktop) */
document.querySelectorAll('.dropdown-menu a[data-model]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const key = a.getAttribute('data-model');
    if (key && typeof switchModel === 'function') switchModel(key);
    document.querySelector('#models').scrollIntoView({ behavior: 'smooth', block: 'start' });
    // mark Models as active
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
    const modelsLink = document.querySelector('.nav-link'); if (modelsLink) modelsLink.classList.add('active');
  });
});

// Allow opening dropdown via click on the Models link (useful for touch/devices)
document.querySelectorAll('.nav-item.dropdown > .nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const parent = link.closest('.nav-item');
    if (!parent) return;
    // toggle open state
    parent.classList.toggle('open');
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const open = document.querySelector('.nav-item.open');
  if (!open) return;
  if (!open.contains(e.target)) open.classList.remove('open');
});

/* Mobile submenu model links */
document.querySelectorAll('.mobile-submenu a[data-model]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const key = a.getAttribute('data-model');
    if (key && typeof switchModel === 'function') switchModel(key);
    closeMobileMenu();
    document.querySelector('#models').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── Model tabs & slider ────────────────── */
const models = {
  ex2: {
    img: 'images/geely-ex2.png',
    alt: 'GEELY EX2',
    detailPage: 'detail-ex2.html',
    specs: ['395 km','25 min','11.5 s'],
    labels: ['Driving Range (NEDC Combined)','DC Fast Charging Time','Acceleration 0 to 100km/h']
  },
  starray: {
    img: 'images/geely-starray.png',
    alt: 'GEELY Starray EM-i',
    detailPage: 'detail-starray.html',
    specs: ['1,370 km','15 min','8.5 s'],
    labels: ['Combined Range (EV+HEV)','AC Charging Time','Acceleration 0 to 100km/h']
  },
  ex5: {
    img: 'images/geely-ex5.png',
    alt: 'GEELY EX5',
    detailPage: 'detail-ex5.html',
    specs: ['450 km','30 min','9.8 s'],
    labels: ['Driving Range (NEDC)','DC Fast Charging Time','Acceleration 0 to 100km/h']
  }
};

const tabOrder = ['ex2','starray','ex5'];
let currentTab = 0;

const modelImg = document.getElementById('model-img');
const specValues = document.querySelectorAll('.spec-value');
const specLabels = document.querySelectorAll('.spec-label');
const viewMoreLink = document.getElementById('view-more-link');

function switchModel(key) {
  const m = models[key];
  modelImg.style.opacity = '0';
  modelImg.style.transform = 'scale(0.97)';
  setTimeout(() => {
    modelImg.src = m.img;
    modelImg.alt = m.alt;
    viewMoreLink.href = m.detailPage;
    const vals = m.specs;
    const units = vals.map(v => v.split(' ')[1] || '');
    const nums  = vals.map(v => v.split(' ')[0]);
    specValues.forEach((el, i) => {
      el.innerHTML = nums[i] + ' <span class="spec-unit">' + (units[i]||'') + '</span>';
    });
    specLabels.forEach((el, i) => { el.textContent = m.labels[i]; });
    modelImg.style.opacity = '1';
    modelImg.style.transform = 'scale(1)';
  }, 160);
}

modelImg.style.transition = 'opacity 0.16s ease, transform 0.16s ease';

// Initialize displayed model on page load
switchModel(tabOrder[currentTab]);

document.querySelectorAll('.tab-btn').forEach((btn, i) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTab = i;
    switchModel(tabOrder[i]);
  });
});

document.getElementById('slider-prev').addEventListener('click', () => {
  currentTab = (currentTab - 1 + tabOrder.length) % tabOrder.length;
  document.querySelectorAll('.tab-btn').forEach((b,i) => b.classList.toggle('active', i===currentTab));
  switchModel(tabOrder[currentTab]);
});
document.getElementById('slider-next').addEventListener('click', () => {
  currentTab = (currentTab + 1) % tabOrder.length;
  document.querySelectorAll('.tab-btn').forEach((b,i) => b.classList.toggle('active', i===currentTab));
  switchModel(tabOrder[currentTab]);
});

/* ── Scroll reveal ──────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
