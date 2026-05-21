/* ============================================
   ON/OFF Digital Menu — Full Application Logic
   Data-driven rendering, Admin CRUD, Carousel,
   Category filtering, Scroll animations, Search
   ============================================ */

// ============================================
// CONSTANTS & DEFAULT DATA
// ============================================
const STORAGE_KEY = 'onoff_menu_data';
const ADMIN_PASSWORD = 'ONOFF2026';

const DEFAULT_CATEGORIES = [
  { id: 'burgers',   name: 'Burgers',   icon: '🍔' },
  { id: 'tacos',     name: 'Tacos',     icon: '🌮' },
  { id: 'panini',    name: 'Panini',    icon: '🥪' },
  { id: 'pizza',     name: 'Pizza',     icon: '🍕' },
  { id: 'chbata',    name: 'Chbata',    icon: '🥖' },
  { id: 'pasticcio', name: 'Pasticcio', icon: '🫕' },
  { id: 'drinks',    name: 'Boissons',  icon: '🥤' },
];

const DEFAULT_MENU_ITEMS = [
  // Burgers
  { id: 1,  name: 'Chicken Burger',       description: 'Poulet croustillant, laitue, tomate, sauce maison',          price: 25, category: 'burgers',   badge: 'popular', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop&q=80' },
  { id: 2,  name: 'Classic Burger',       description: 'Bœuf grillé, cheddar fondu, oignons, cornichons',            price: 30, category: 'burgers',   badge: '',        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=600&fit=crop&q=80' },
  { id: 3,  name: 'Double Smash Burger',  description: 'Double bœuf smashé, fromage fondant, sauce BBQ fumée',       price: 40, category: 'burgers',   badge: 'hot',     image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=600&fit=crop&q=80' },
  { id: 4,  name: 'Burger Texan',         description: 'Bœuf, oignons rings, bacon croustillant, sauce BBQ',         price: 38, category: 'burgers',   badge: '',        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee15d?w=600&h=600&fit=crop&q=80' },

  // Tacos
  { id: 5,  name: 'Tacos Poulet',         description: 'Poulet grillé, frites, fromage, sauce fromagère',            price: 25, category: 'tacos',     badge: '',        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=600&fit=crop&q=80' },
  { id: 6,  name: 'Tacos Mchwi',          description: '100% Mchwi — Healthy & Tasty, grillé au feu de bois',        price: 30, category: 'tacos',     badge: 'new',     image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&h=600&fit=crop&q=80' },
  { id: 7,  name: 'Tacos Viande Hachée',  description: 'Viande hachée, frites, fromage fondant, sauce algérienne',   price: 28, category: 'tacos',     badge: '',        image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&h=600&fit=crop&q=80' },
  { id: 8,  name: 'Tacos Mixte',          description: 'Poulet + viande hachée, frites, double fromage',             price: 35, category: 'tacos',     badge: 'hot',     image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=600&fit=crop&q=80' },

  // Panini
  { id: 9,  name: 'Panini Thon',          description: 'Thon, fromage, légumes frais, sauce maison',                 price: 20, category: 'panini',    badge: '',        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=600&fit=crop&q=80' },
  { id: 10, name: 'Panini Poulet',        description: 'Poulet grillé, crudités, sauce fromagère onctueuse',         price: 22, category: 'panini',    badge: '',        image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&h=600&fit=crop&q=80' },
  { id: 11, name: 'Panini Mixte',         description: 'Poulet, viande hachée, fromage, sauce spéciale',             price: 28, category: 'panini',    badge: 'popular', image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357b3e3?w=600&h=600&fit=crop&q=80' },

  // Pizza
  { id: 12, name: 'Pizza Margherita',     description: 'Sauce tomate, mozzarella fondante, basilic frais',           price: 30, category: 'pizza',     badge: '',        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=600&fit=crop&q=80' },
  { id: 13, name: 'Pizza Pepperoni',      description: 'Sauce tomate, mozzarella, pepperoni épicé',                  price: 35, category: 'pizza',     badge: 'hot',     image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=600&fit=crop&q=80' },
  { id: 14, name: 'Calzone',              description: 'Pâte farcie, viande, poivrons, fromage fondant',             price: 35, category: 'pizza',     badge: 'new',     image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop&q=80' },
  { id: 15, name: 'Pizza 4 Fromages',     description: 'Mozzarella, cheddar, emmental, chèvre',                     price: 38, category: 'pizza',     badge: '',        image: 'https://images.unsplash.com/photo-1541745537411-b8d1e5829e0a?w=600&h=600&fit=crop&q=80' },

  // Chbata
  { id: 16, name: 'Chbata Mchwi',         description: 'Chbata grillée, garnie de légumes frais et sauce',           price: 20, category: 'chbata',    badge: 'new',     image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop&q=80' },
  { id: 17, name: 'Chbata Poulet',        description: 'Chbata grillée, poulet émincé, crudités, sauce maison',      price: 25, category: 'chbata',    badge: '',        image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&h=600&fit=crop&q=80' },

  // Pasticcio
  { id: 18, name: 'Pasticcio Jambon',     description: 'Pâtes au four, jambon, béchamel, fromage gratiné',           price: 30, category: 'pasticcio', badge: 'popular', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=600&fit=crop&q=80' },
  { id: 19, name: 'Pasticcio Poulet',     description: 'Pâtes au four, poulet, champignons, fromage gratiné',        price: 32, category: 'pasticcio', badge: '',        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=600&fit=crop&q=80' },

  // Drinks
  { id: 20, name: 'Pepsi',                description: 'Canette 33cl bien fraîche',                                  price: 8,  category: 'drinks',    badge: '',        image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&h=600&fit=crop&q=80' },
  { id: 21, name: 'Jus d\'Orange Frais',  description: '100% pur jus, pressé à la minute',                           price: 12, category: 'drinks',    badge: '',        image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600&h=600&fit=crop&q=80' },
  { id: 22, name: 'Eau Minérale',         description: 'Sidi Ali ou Aïn Saïss — 50cl',                               price: 5,  category: 'drinks',    badge: '',        image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=600&fit=crop&q=80' },
  { id: 23, name: 'Milkshake',            description: 'Vanille, chocolat ou fraise — Crémeux et glacé',             price: 18, category: 'drinks',    badge: 'popular', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=600&fit=crop&q=80' },
];

const DEFAULT_PROMOTIONS = [
  { id: 1, title: 'Promo L3chra',    subtitle: 'Chicken Burger + Pasticcio + Tacos + Panini + Pepsi', price: '99 DH',  badge: '🔥 Offre Spéciale', image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&h=500&fit=crop&q=80' },
  { id: 2, title: 'Tacos Mchwi',     subtitle: '100% Mchwi — Healthy & Tasty, nouveau !',             price: '',       badge: '🆕 Nouveau',        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=500&fit=crop&q=80' },
  { id: 3, title: 'Chbata Mchwi',    subtitle: 'جرّب و حكم — À partir de 20DH',                      price: '20 DH',  badge: '💰 Bon Prix',        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=500&fit=crop&q=80' },
  { id: 4, title: 'Pizza × Calzon',  subtitle: 'Spécial chaque samedi !',                             price: '',       badge: '🍕 Nhar Sebt',       image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=500&fit=crop&q=80' },
];

// ============================================
// STATE
// ============================================
let state = {
  categories: [],
  menuItems: [],
  promotions: [],
  activeCategory: 'all',
  searchQuery: '',
  isAdmin: false,
  carouselIndex: 0,
  carouselInterval: null,
};

// ============================================
// DATA MANAGEMENT (LocalStorage)
// ============================================
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state.categories = parsed.categories || DEFAULT_CATEGORIES;
      state.menuItems = parsed.menuItems || DEFAULT_MENU_ITEMS;
      state.promotions = parsed.promotions || DEFAULT_PROMOTIONS;
    } else {
      resetToDefaults();
    }
  } catch (e) {
    console.warn('Failed to load data, using defaults:', e);
    resetToDefaults();
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      categories: state.categories,
      menuItems: state.menuItems,
      promotions: state.promotions,
    }));
  } catch (e) {
    console.warn('Failed to save data:', e);
  }
}

function resetToDefaults() {
  state.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
  state.menuItems = JSON.parse(JSON.stringify(DEFAULT_MENU_ITEMS));
  state.promotions = JSON.parse(JSON.stringify(DEFAULT_PROMOTIONS));
}

function getNextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(i => i.id)) + 1 : 1;
}

// ============================================
// RENDERING — CAROUSEL
// ============================================
function renderCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  if (!track || !dotsContainer) return;

  track.innerHTML = state.promotions.map(promo => `
    <div class="carousel-slide">
      <img src="${escapeHtml(promo.image)}" alt="${escapeHtml(promo.title)}" loading="lazy" />
      <div class="carousel-caption">
        ${promo.badge ? `<span class="promo-badge">${escapeHtml(promo.badge)}</span>` : ''}
        <h2>${escapeHtml(promo.title)}</h2>
        <p>${escapeHtml(promo.subtitle)}</p>
        ${promo.price ? `<span class="promo-price">${escapeHtml(promo.price)}</span>` : ''}
      </div>
    </div>
  `).join('');

  dotsContainer.innerHTML = state.promotions.map((_, i) => `
    <span class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}"></span>
  `).join('');

  state.carouselIndex = 0;
  initCarousel();
}

// ============================================
// RENDERING — CATEGORY TABS
// ============================================
function renderCategoryTabs() {
  const container = document.getElementById('categoryTabs');
  if (!container) return;

  let html = `<button class="category-tab active" data-category="all" role="tab">
    <span class="tab-icon">🍽️</span> Tout
  </button>`;

  state.categories.forEach(cat => {
    html += `<button class="category-tab" data-category="${escapeHtml(cat.id)}" role="tab">
      <span class="tab-icon">${cat.icon}</span> ${escapeHtml(cat.name)}
    </button>`;
  });

  container.innerHTML = html;
  bindCategoryTabEvents();
}

function bindCategoryTabEvents() {
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      state.activeCategory = category;
      renderMenuItems();
    });
  });
}

// ============================================
// RENDERING — MENU ITEMS (WITH SEARCH)
// ============================================
function renderMenuItems() {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;

  const filtered = state.menuItems.filter(item => {
    const matchesCategory = state.activeCategory === 'all' || item.category === state.activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(state.searchQuery) || item.description.toLowerCase().includes(state.searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-items">
        <div class="no-icon">🔍</div>
        <p>Aucun article trouvé.</p>
      </div>`;
    return;
  }

  const badgeLabels = { new: 'Nouveau', hot: '🔥 Hot', popular: '⭐ Populaire' };

  grid.innerHTML = filtered.map(item => `
    <div class="menu-item" data-category="${escapeHtml(item.category)}" data-id="${item.id}">
      ${item.badge ? `<span class="item-badge ${item.badge}">${badgeLabels[item.badge] || item.badge}</span>` : ''}
      <div class="item-image">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=600&h=600&fit=crop&q=80'" />
      </div>
      <div class="item-content">
        <h3 class="item-name">${escapeHtml(item.name)}</h3>
        <p class="item-description">${escapeHtml(item.description)}</p>
        <div class="item-footer">
          <span class="item-price">${item.price} <span class="currency">DH</span></span>
        </div>
      </div>
    </div>
  `).join('');

  // Animate items in
  requestAnimationFrame(() => {
    const items = grid.querySelectorAll('.menu-item');
    items.forEach((item, i) => {
      setTimeout(() => item.classList.add('visible'), i * 60);
    });
  });
}

// ============================================
// CAROUSEL LOGIC
// ============================================
function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!track) return;

  const totalSlides = state.promotions.length;
  if (totalSlides === 0) return;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    state.carouselIndex = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === state.carouselIndex));
  }

  function next() { goToSlide(state.carouselIndex + 1); }
  function prev() { goToSlide(state.carouselIndex - 1); }

  function startAutoPlay() {
    stopAutoPlay();
    state.carouselInterval = setInterval(next, 4500);
  }

  function stopAutoPlay() {
    if (state.carouselInterval) clearInterval(state.carouselInterval);
  }

  // Arrows
  if (prevBtn) prevBtn.onclick = () => { prev(); startAutoPlay(); };
  if (nextBtn) nextBtn.onclick = () => { next(); startAutoPlay(); };

  // Dots
  dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); startAutoPlay(); });
  });

  // Touch/swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; stopAutoPlay(); }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); }
    startAutoPlay();
  }, { passive: true });

  startAutoPlay();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }
}

// ============================================
// ADMIN PANEL LOGIC
// ============================================
function initAdmin() {
  const dashboard = document.getElementById('adminDashboard');
  const logoutBtn = document.getElementById('adminLogout');
  const passwordModal = document.getElementById('passwordModal');
  const passwordInput = document.getElementById('adminPasswordInput');
  const passwordSubmit = document.getElementById('passwordSubmit');
  const passwordCancel = document.getElementById('passwordCancel');
  const passwordError = document.getElementById('passwordError');

  // Secret Admin Trigger
  const headerLogo = document.getElementById('headerLogo');
  let clickCount = 0;
  let clickTimer = null;

  if (headerLogo) {
    headerLogo.addEventListener('click', () => {
      clickCount++;
      if (clickCount === 1) {
        clickTimer = setTimeout(() => {
          clickCount = 0;
        }, 2500); // Reset clicks after 2.5s
      }
      if (clickCount >= 5) {
        clearTimeout(clickTimer);
        clickCount = 0;
        
        if (state.isAdmin) {
          openAdminPanel();
        } else {
          showModal('passwordModal');
          passwordInput.value = '';
          passwordError.style.display = 'none';
          setTimeout(() => passwordInput.focus(), 300);
        }
      }
    });
  }

  // Password submit
  passwordSubmit.addEventListener('click', () => {
    if (passwordInput.value === ADMIN_PASSWORD) {
      state.isAdmin = true;
      hideModal('passwordModal');
      openAdminPanel();
    } else {
      passwordError.style.display = 'block';
      passwordInput.classList.add('shake');
      setTimeout(() => passwordInput.classList.remove('shake'), 400);
    }
  });

  passwordInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') passwordSubmit.click();
  });

  // Close/Logout admin
  if (logoutBtn) logoutBtn.addEventListener('click', closeAdminPanel);

  // Admin tabs
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('admin' + capitalize(tab.dataset.tab)).classList.add('active');
    });
  });

  // Add buttons
  document.getElementById('addItemBtn').addEventListener('click', () => openEditItemModal(null));
  document.getElementById('addCategoryBtn').addEventListener('click', () => openEditCategoryModal(null));
  document.getElementById('addPromoBtn').addEventListener('click', () => openEditPromoModal(null));

  // Edit item modal
  document.getElementById('editCancel').addEventListener('click', () => hideModal('editModal'));
  document.getElementById('editSave').addEventListener('click', saveMenuItem);

  // Category modal
  document.getElementById('categoryEditCancel').addEventListener('click', () => hideModal('categoryEditModal'));
  document.getElementById('categoryEditSave').addEventListener('click', saveCategory);

  // Promo modal
  document.getElementById('promoEditCancel').addEventListener('click', () => hideModal('promoEditModal'));
  document.getElementById('promoEditSave').addEventListener('click', savePromo);
}

function openAdminPanel() {
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('adminDashboard').classList.add('visible');
  window.scrollTo(0, 0);
  renderAdminItems();
  renderAdminCategories();
  renderAdminPromos();
}

function closeAdminPanel() {
  state.isAdmin = false;
  document.getElementById('adminDashboard').classList.remove('visible');
  document.getElementById('mainApp').classList.remove('hidden');
}

// ---------- Admin: Render Items List ----------
function renderAdminItems() {
  const list = document.getElementById('adminItemsList');
  if (state.menuItems.length === 0) {
    list.innerHTML = '<div class="admin-empty"><div class="empty-icon">🍽️</div><p>Aucun article. Ajoutez-en un !</p></div>';
    return;
  }

  list.innerHTML = state.menuItems.map(item => {
    const cat = state.categories.find(c => c.id === item.category);
    return `
    <div class="admin-list-item">
      <img class="item-thumb" src="${escapeHtml(item.image)}" alt="" onerror="this.src='https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=100&h=100&fit=crop&q=60'" />
      <div class="item-info">
        <h4>${escapeHtml(item.name)}</h4>
        <div class="item-meta">
          <span class="meta-category">${cat ? cat.icon + ' ' + cat.name : item.category}</span>
          <span class="meta-price">${item.price} DH</span>
        </div>
      </div>
      <div class="item-actions">
        <button class="edit-btn" onclick="openEditItemModal(${item.id})" title="Modifier">✏️</button>
        <button class="delete-btn" onclick="deleteMenuItem(${item.id})" title="Supprimer">🗑️</button>
      </div>
    </div>`;
  }).join('');
}

// ---------- Admin: Render Categories List ----------
function renderAdminCategories() {
  const list = document.getElementById('adminCategoriesList');
  if (state.categories.length === 0) {
    list.innerHTML = '<div class="admin-empty"><div class="empty-icon">📁</div><p>Aucune catégorie.</p></div>';
    return;
  }

  list.innerHTML = state.categories.map(cat => {
    const count = state.menuItems.filter(i => i.category === cat.id).length;
    return `
    <div class="admin-list-item">
      <div style="width:56px;height:56px;border-radius:10px;background:var(--bg-glass);display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0;">${cat.icon}</div>
      <div class="item-info">
        <h4>${escapeHtml(cat.name)}</h4>
        <p>${count} article${count !== 1 ? 's' : ''}</p>
      </div>
      <div class="item-actions">
        <button class="edit-btn" onclick="openEditCategoryModal('${escapeHtml(cat.id)}')" title="Modifier">✏️</button>
        <button class="delete-btn" onclick="deleteCategory('${escapeHtml(cat.id)}')" title="Supprimer">🗑️</button>
      </div>
    </div>`;
  }).join('');
}

// ---------- Admin: Render Promos List ----------
function renderAdminPromos() {
  const list = document.getElementById('adminPromosList');
  if (state.promotions.length === 0) {
    list.innerHTML = '<div class="admin-empty"><div class="empty-icon">🎉</div><p>Aucune promo active.</p></div>';
    return;
  }

  list.innerHTML = state.promotions.map(promo => `
    <div class="admin-list-item">
      <img class="item-thumb" src="${escapeHtml(promo.image)}" alt="" onerror="this.src='https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=100&h=100&fit=crop&q=60'" />
      <div class="item-info">
        <h4>${escapeHtml(promo.title)}</h4>
        <p>${escapeHtml(promo.subtitle)}</p>
        ${promo.price ? `<div class="item-meta"><span class="meta-price">${escapeHtml(promo.price)}</span></div>` : ''}
      </div>
      <div class="item-actions">
        <button class="edit-btn" onclick="openEditPromoModal(${promo.id})" title="Modifier">✏️</button>
        <button class="delete-btn" onclick="deletePromo(${promo.id})" title="Supprimer">🗑️</button>
      </div>
    </div>
  `).join('');
}

// ---------- Admin: Item CRUD ----------
function openEditItemModal(id) {
  const modal = document.getElementById('editModal');
  const titleEl = document.getElementById('editModalTitle');
  const descEl = document.getElementById('editModalDesc');
  const categorySelect = document.getElementById('editCategory');

  // Populate category dropdown
  categorySelect.innerHTML = state.categories.map(cat =>
    `<option value="${escapeHtml(cat.id)}">${cat.icon} ${escapeHtml(cat.name)}</option>`
  ).join('');

  if (id) {
    const item = state.menuItems.find(i => i.id === id);
    if (!item) return;
    titleEl.textContent = 'Modifier l\'article';
    descEl.textContent = 'Modifiez les informations ci-dessous';
    document.getElementById('editItemId').value = id;
    document.getElementById('editName').value = item.name;
    document.getElementById('editDesc').value = item.description;
    document.getElementById('editPrice').value = item.price;
    document.getElementById('editCategory').value = item.category;
    document.getElementById('editImage').value = item.image;
    document.getElementById('editBadge').value = item.badge || '';
  } else {
    titleEl.textContent = 'Ajouter un article';
    descEl.textContent = 'Remplissez les informations de l\'article';
    document.getElementById('editItemId').value = '';
    document.getElementById('editName').value = '';
    document.getElementById('editDesc').value = '';
    document.getElementById('editPrice').value = '';
    document.getElementById('editImage').value = '';
    document.getElementById('editBadge').value = '';
  }

  showModal('editModal');
}

function saveMenuItem() {
  const id = document.getElementById('editItemId').value;
  const name = document.getElementById('editName').value.trim();
  const description = document.getElementById('editDesc').value.trim();
  const price = parseInt(document.getElementById('editPrice').value, 10);
  const category = document.getElementById('editCategory').value;
  const image = document.getElementById('editImage').value.trim() || 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=600&h=600&fit=crop&q=80';
  const badge = document.getElementById('editBadge').value;

  if (!name || isNaN(price)) {
    alert('Veuillez remplir le nom et le prix.');
    return;
  }

  if (id) {
    // Edit existing
    const item = state.menuItems.find(i => i.id === parseInt(id, 10));
    if (item) {
      item.name = name;
      item.description = description;
      item.price = price;
      item.category = category;
      item.image = image;
      item.badge = badge;
    }
  } else {
    // Add new
    state.menuItems.push({
      id: getNextId(state.menuItems),
      name, description, price, category, image, badge
    });
  }

  saveData();
  hideModal('editModal');
  renderMenuItems();
  renderAdminItems();
}

function deleteMenuItem(id) {
  if (!confirm('Supprimer cet article ?')) return;
  state.menuItems = state.menuItems.filter(i => i.id !== id);
  saveData();
  renderMenuItems();
  renderAdminItems();
}

// ---------- Admin: Category CRUD ----------
function openEditCategoryModal(id) {
  const titleEl = document.getElementById('categoryModalTitle');

  if (id) {
    const cat = state.categories.find(c => c.id === id);
    if (!cat) return;
    titleEl.textContent = 'Modifier la catégorie';
    document.getElementById('categoryEditId').value = id;
    document.getElementById('categoryName').value = cat.name;
    document.getElementById('categoryIcon').value = cat.icon;
  } else {
    titleEl.textContent = 'Ajouter une catégorie';
    document.getElementById('categoryEditId').value = '';
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryIcon').value = '';
  }

  showModal('categoryEditModal');
}

function saveCategory() {
  const oldId = document.getElementById('categoryEditId').value;
  const name = document.getElementById('categoryName').value.trim();
  const icon = document.getElementById('categoryIcon').value.trim() || '🍽️';

  if (!name) { alert('Veuillez entrer un nom.'); return; }

  const newId = name.toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_');

  if (oldId) {
    const cat = state.categories.find(c => c.id === oldId);
    if (cat) {
      // Update items referencing old category id
      if (oldId !== newId) {
        state.menuItems.forEach(item => {
          if (item.category === oldId) item.category = newId;
        });
      }
      cat.id = newId;
      cat.name = name;
      cat.icon = icon;
    }
  } else {
    if (state.categories.find(c => c.id === newId)) {
      alert('Cette catégorie existe déjà.');
      return;
    }
    state.categories.push({ id: newId, name, icon });
  }

  saveData();
  hideModal('categoryEditModal');
  renderCategoryTabs();
  renderMenuItems();
  renderAdminCategories();
  renderAdminItems();
}

function deleteCategory(id) {
  const count = state.menuItems.filter(i => i.category === id).length;
  if (count > 0) {
    if (!confirm(`Cette catégorie contient ${count} article(s). Les articles seront aussi supprimés. Continuer ?`)) return;
    state.menuItems = state.menuItems.filter(i => i.category !== id);
  } else {
    if (!confirm('Supprimer cette catégorie ?')) return;
  }
  state.categories = state.categories.filter(c => c.id !== id);
  saveData();
  renderCategoryTabs();
  renderMenuItems();
  renderAdminCategories();
  renderAdminItems();
}

// ---------- Admin: Promo CRUD ----------
function openEditPromoModal(id) {
  const titleEl = document.getElementById('promoModalTitle');

  if (id) {
    const promo = state.promotions.find(p => p.id === id);
    if (!promo) return;
    titleEl.textContent = 'Modifier la promo';
    document.getElementById('promoEditId').value = id;
    document.getElementById('promoTitle').value = promo.title;
    document.getElementById('promoSubtitle').value = promo.subtitle;
    document.getElementById('promoPrice').value = promo.price;
    document.getElementById('promoBadge').value = promo.badge;
    document.getElementById('promoImage').value = promo.image;
  } else {
    titleEl.textContent = 'Ajouter une promo';
    document.getElementById('promoEditId').value = '';
    document.getElementById('promoTitle').value = '';
    document.getElementById('promoSubtitle').value = '';
    document.getElementById('promoPrice').value = '';
    document.getElementById('promoBadge').value = '';
    document.getElementById('promoImage').value = '';
  }

  showModal('promoEditModal');
}

function savePromo() {
  const id = document.getElementById('promoEditId').value;
  const title = document.getElementById('promoTitle').value.trim();
  const subtitle = document.getElementById('promoSubtitle').value.trim();
  const price = document.getElementById('promoPrice').value.trim();
  const badge = document.getElementById('promoBadge').value.trim();
  const image = document.getElementById('promoImage').value.trim() || 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=800&h=500&fit=crop&q=80';

  if (!title) { alert('Veuillez entrer un titre.'); return; }

  if (id) {
    const promo = state.promotions.find(p => p.id === parseInt(id, 10));
    if (promo) {
      promo.title = title;
      promo.subtitle = subtitle;
      promo.price = price;
      promo.badge = badge;
      promo.image = image;
    }
  } else {
    state.promotions.push({
      id: getNextId(state.promotions),
      title, subtitle, price, badge, image
    });
  }

  saveData();
  hideModal('promoEditModal');
  renderCarousel();
  renderAdminPromos();
}

function deletePromo(id) {
  if (!confirm('Supprimer cette promotion ?')) return;
  state.promotions = state.promotions.filter(p => p.id !== id);
  saveData();
  renderCarousel();
  renderAdminPromos();
}

// ============================================
// MODAL UTILITIES
// ============================================
function showModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('visible');
    // Close on backdrop click
    modal.onclick = (e) => {
      if (e.target === modal) hideModal(id);
    };
  }
}

function hideModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('visible');
}

// ============================================
// UTILITIES
// ============================================
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============================================
// INITIALIZATION
// ============================================
function init() {
  loadData();
  renderCarousel();
  renderCategoryTabs();
  
  // Setup Search Input Event Listener
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase();
      renderMenuItems();
    });
  }
  
  renderMenuItems();
  initScrollAnimations();
  initAdmin();
}

document.addEventListener('DOMContentLoaded', init);

// Expose functions to global for onclick handlers in rendered HTML
window.openEditItemModal = openEditItemModal;
window.deleteMenuItem = deleteMenuItem;
window.openEditCategoryModal = openEditCategoryModal;
window.deleteCategory = deleteCategory;
window.openEditPromoModal = openEditPromoModal;
window.deletePromo = deletePromo;
