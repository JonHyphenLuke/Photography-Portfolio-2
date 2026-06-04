/* =============================================
   LENS & LIGHT — Main JavaScript
   ============================================= */

// ---- CUSTOM CURSOR ----
const cursor = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, .portfolio-card, .blog-card, .shop-card, .filter-btn, .t-dot').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorTrail.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorTrail.classList.remove('hover'); });
});

// ---- NAV SCROLL ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- MOBILE NAV ----
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'))
);

// ---- REVEAL ON SCROLL ----
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = (Array.from(entry.target.parentElement.children).indexOf(entry.target) * 0.07) + 's';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- PORTFOLIO DATA ----
const portfolioItems = [
  { id: 1, title: 'Concrete Dreams', category: 'architecture', color: '#1a0a00', accent: '#ff3d00', price: 280, edition: 'Ed. 1/25' },
  { id: 2, title: 'Golden Hour', category: 'landscape', color: '#0a0a0a', accent: '#ffe000', price: 350, edition: 'Ed. 1/15' },
  { id: 3, title: 'Porcelain', category: 'portrait', color: '#050510', accent: '#00e5ff', price: 420, edition: 'Ed. 1/10' },
  { id: 4, title: 'Steel & Glass', category: 'architecture', color: '#000a0a', accent: '#c850c0', price: 195, edition: 'Ed. 1/30' },
  { id: 5, title: 'Solitude', category: 'landscape', color: '#050505', accent: '#ff3d00', price: 310, edition: 'Ed. 1/20' },
  { id: 6, title: 'Neon Bones', category: 'conceptual', color: '#080008', accent: '#ffe000', price: 580, edition: 'Ed. 1/5' },
  { id: 7, title: 'Meridian', category: 'architecture', color: '#00050a', accent: '#00e5ff', price: 245, edition: 'Ed. 1/25' },
  { id: 8, title: 'Raw Light', category: 'portrait', color: '#0a0300', accent: '#c850c0', price: 395, edition: 'Ed. 1/12' },
  { id: 9, title: 'Deep Field', category: 'conceptual', color: '#000008', accent: '#ff3d00', price: 620, edition: 'Ed. 1/3' },
];

// Generate gradient backgrounds for demo (replace with real img tags in production)
function makeGradient(color, accent) {
  return `linear-gradient(135deg, ${color} 0%, ${accent}22 50%, ${color} 100%), 
          repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 40px),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 40px)`;
}

function renderPortfolio(filter = 'all') {
  const grid = document.getElementById('portfolioGrid');
  const items = filter === 'all' ? portfolioItems : portfolioItems.filter(i => i.category === filter);
  grid.innerHTML = items.map(item => `
    <div class="portfolio-card" data-id="${item.id}" data-category="${item.category}">
      <div class="card-bg" style="background: ${makeGradient(item.color, item.accent)};"></div>
      <div class="card-overlay"></div>
      <div class="card-expand">⤢</div>
      <div class="card-info">
        <h3>${item.title}</h3>
        <div class="card-tag">${item.category} · ${item.edition}</div>
      </div>
    </div>
  `).join('');

  // Rebind events
  grid.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('click', () => openLightbox(parseInt(card.dataset.id)));
    card.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorTrail.classList.add('hover'); });
    card.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorTrail.classList.remove('hover'); });
  });
}

// Filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPortfolio(btn.dataset.filter);
  });
});

renderPortfolio();

// ---- LIGHTBOX ----
function openLightbox(id) {
  const item = portfolioItems.find(i => i.id === id);
  if (!item) return;
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImage').style.background = makeGradient(item.color, item.accent);
  document.getElementById('lightboxInfo').innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)} · ${item.edition}</p>
    <span class="price">$${item.price}</span>
    <button class="btn btn-primary" onclick="addToCart(${item.id}, '${item.title}', ${item.price})">Add to Cart</button>
    <p style="margin-top:.8rem;font-family:var(--font-mono);font-size:.7rem;color:var(--text-dim);">Museum-quality Giclée · Archival paper · Hand-signed</p>
  `;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
document.getElementById('lightboxClose').addEventListener('click', () => {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
});
document.getElementById('lightbox').addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ---- BLOG DATA ----
const blogPosts = [
  {
    title: 'Chasing the Blue Hour: Patagonia Behind the Lens',
    category: 'Behind the Shot',
    date: 'Nov 2025',
    excerpt: 'Three weeks, 40kg of gear, and one elusive moment of violet light above the Torres. What it really takes to get the shot.',
    color: '#001020', accent: '#00e5ff'
  },
  {
    title: 'Why I Shoot on Film (And Why I Always Come Back to Digital)',
    category: 'Process',
    date: 'Oct 2025',
    excerpt: 'Film taught me patience. Digital gave me freedom. After 12 years, I finally understand how to use both.',
    color: '#100a00', accent: '#ffe000'
  },
  {
    title: 'The Architecture of Shadows: Brutalism and Light',
    category: 'Series Notes',
    date: 'Sep 2025',
    excerpt: 'Brutalist buildings weren\'t designed for photography. That tension — between mass and light — is exactly what makes them compelling.',
    color: '#08000a', accent: '#c850c0'
  },
];

function renderBlog() {
  const grid = document.getElementById('blogGrid');
  grid.innerHTML = blogPosts.map((post, i) => `
    <article class="blog-card reveal" style="transition-delay:${i * 0.12}s">
      <div class="blog-card-image" style="background: ${makeGradient(post.color, post.accent)};"></div>
      <div class="blog-card-body">
        <div class="blog-card-meta">${post.category} · ${post.date}</div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <span class="blog-read-more">Read the story →</span>
      </div>
    </article>
  `).join('');
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
renderBlog();

// ---- SHOP DATA ----
const shopItems = [
  { id: 101, title: 'Concrete Dreams', category: 'architecture', price: 280, edition: 'Ed. 1/25', sizes: ['20×24"', '30×36"', '40×50"'], color: '#1a0a00', accent: '#ff3d00' },
  { id: 102, title: 'Golden Hour', category: 'landscape', price: 350, edition: 'Ed. 1/15', sizes: ['16×20"', '24×30"', '40×50"'], color: '#0a0800', accent: '#ffe000' },
  { id: 103, title: 'Porcelain', category: 'portrait', price: 420, edition: 'SOLD OUT', sizes: ['20×24"'], color: '#050510', accent: '#00e5ff', soldout: true },
  { id: 104, title: 'Neon Bones', category: 'conceptual', price: 580, edition: 'Ed. 1/5', sizes: ['24×30"', '40×50"'], color: '#080008', accent: '#c850c0' },
  { id: 105, title: 'Steel & Glass', category: 'architecture', price: 195, edition: 'Ed. 1/30', sizes: ['16×20"', '20×24"', '30×36"'], color: '#000a0a', accent: '#00e5ff' },
  { id: 106, title: 'Solitude', category: 'landscape', price: 310, edition: 'Ed. 1/20', sizes: ['20×24"', '30×36"'], color: '#050505', accent: '#ff3d00' },
  { id: 107, title: 'Deep Field', category: 'conceptual', price: 620, edition: 'Ed. 1/3', sizes: ['30×36"', '40×50"'], color: '#000008', accent: '#ffe000' },
  { id: 108, title: 'Raw Light', category: 'portrait', price: 395, edition: 'Ed. 1/12', sizes: ['20×24"', '30×36"'], color: '#0a0300', accent: '#c850c0' },
];

function renderShop() {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = shopItems.map((item, i) => `
    <div class="shop-card reveal" style="transition-delay:${(i % 4) * 0.1}s">
      <div class="shop-card-image" style="background: ${makeGradient(item.color, item.accent)};">
        <span class="shop-card-badge">${item.soldout ? 'Sold Out' : 'Limited'}</span>
      </div>
      <div class="shop-card-body">
        <h3>${item.title}</h3>
        <div class="shop-card-meta" style="font-family:var(--font-mono);font-size:.68rem;color:var(--text-dim);margin-bottom:.4rem;">${item.edition}</div>
        <div class="shop-card-sizes">
          ${item.sizes.map(s => `<span class="size-tag">${s}</span>`).join('')}
        </div>
        <div class="shop-card-footer">
          <span class="shop-price">$${item.price}</span>
          ${item.soldout
            ? `<span style="font-family:var(--font-mono);font-size:.68rem;color:var(--text-dim);letter-spacing:.1em;">SOLD OUT</span>`
            : `<button class="add-to-cart" onclick="addToCart(${item.id}, '${item.title}', ${item.price})">Add to Cart</button>`}
        </div>
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
renderShop();

// ---- CART ----
let cart = [];

function addToCart(id, title, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ id, title, price, qty: 1 }); }
  updateCartUI();

  // Pulse animation
  const bar = document.getElementById('cartBar');
  bar.classList.add('visible');
  bar.animate([{ transform: 'translateX(-50%) scale(1.03)' }, { transform: 'translateX(-50%) scale(1)' }], { duration: 200 });
}

function updateCartUI() {
  const totalItems = cart.reduce((a, i) => a + i.qty, 0);
  const totalPrice = cart.reduce((a, i) => a + i.price * i.qty, 0);
  document.getElementById('cartCount').textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
  document.getElementById('cartTotal').textContent = `$${totalPrice.toFixed(2)}`;
  document.getElementById('cartBar').classList.toggle('visible', totalItems > 0);
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
  const itemsEl = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  itemsEl.innerHTML = cart.map(i => `
    <div class="cart-item">
      <span>${i.title}${i.qty > 1 ? ` ×${i.qty}` : ''}</span>
      <span style="color:var(--accent-3);">$${(i.price * i.qty).toFixed(2)}</span>
    </div>
  `).join('');
  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
  summaryEl.textContent = `Total: $${total.toFixed(2)}`;
  document.getElementById('checkoutModal').classList.add('open');
  document.body.style.overflow = 'hidden';
});

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('checkoutModal').classList.remove('open');
  document.body.style.overflow = '';
});
document.getElementById('checkoutModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) {
    e.currentTarget.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ---- TESTIMONIALS ----
const testimonials = document.querySelectorAll('.testimonial');
const dotsContainer = document.getElementById('testimonialDots');
let currentTestimonial = 0;

testimonials.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'btn t-dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToTestimonial(i));
  dotsContainer.appendChild(dot);
});

function goToTestimonial(n) {
  testimonials[currentTestimonial].classList.remove('active');
  dotsContainer.children[currentTestimonial].classList.remove('active');
  currentTestimonial = n;
  testimonials[currentTestimonial].classList.add('active');
  dotsContainer.children[currentTestimonial].classList.add('active');
}

setInterval(() => goToTestimonial((currentTestimonial + 1) % testimonials.length), 5000);

// ---- CONTACT FORM ----
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Message Sent ✓';
  btn.style.background = '#00c853';
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ---- PARALLAX HERO FLOATS ----
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelector('.float-1').style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
  document.querySelector('.float-2').style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  document.querySelector('.float-3').style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
});

// ---- SMOOTH ACTIVE NAV HIGHLIGHTING ----
const sections = ['hero', 'portfolio', 'blog', 'shop', 'contact'];
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 200) current = id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--white)' : '';
  });
}, { passive: true });
