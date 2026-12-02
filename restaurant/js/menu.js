

'use strict';

// MENU DATA
const menuItems = [
  // STARTERS
  { id: 's1', cat: 'starters', name: 'Burrata & Heirloom Tomato', desc: 'Creamy burrata over a bed of heirloom tomatoes, fresh basil pesto, aged balsamic reduction, and fleur de sel.', price: 18, cal: 340, time: '10 min', spice: 0, rating: 4.9, reviews: 142, image: 'https://images.unsplash.com/photo-1591985666643-368bab06e773?w=600&q=80', tags: ['vegetarian', 'gluten-free', 'popular', 'chef-recommended'], ingredients: ['burrata', 'heirloom tomatoes', 'basil', 'balsamic', 'olive oil'], badge: 'Chef\'s Pick' },
  { id: 's2', cat: 'starters', name: 'Crispy Calamari', desc: 'Lightly dusted calamari rings, fried golden, served with saffron aioli and pickled peppers.', price: 16, cal: 420, time: '12 min', spice: 1, rating: 4.7, reviews: 98, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80', tags: ['popular'], ingredients: ['calamari', 'semolina', 'saffron', 'aioli', 'peppers'], badge: 'Popular' },
  { id: 's3', cat: 'starters', name: 'Truffle Arancini', desc: 'Crispy risotto balls infused with black truffle, fontina cheese, and fresh herbs.', price: 19, cal: 380, time: '15 min', spice: 0, rating: 4.8, reviews: 76, image: 'https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=600&q=80', tags: ['vegetarian', 'chef-recommended'], ingredients: ['arborio rice', 'black truffle', 'fontina', 'herbs', 'breadcrumbs'], badge: '' },
  { id: 's4', cat: 'starters', name: 'Spiced Lamb Kofta', desc: 'Hand-rolled lamb koftas with Moroccan spices, served with tzatziki, harissa and warm flatbread.', price: 22, cal: 490, time: '18 min', spice: 3, rating: 4.6, reviews: 54, image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80', tags: ['spicy', 'popular'], ingredients: ['lamb', 'cumin', 'coriander', 'harissa', 'tzatziki'], badge: 'Spicy' },

  // MAIN COURSE
  { id: 'm1', cat: 'mains', name: 'Pan-Seared Sea Bass', desc: 'Atlantic sea bass with saffron beurre blanc, crispy capers, fennel salad and lemon zest.', price: 38, cal: 520, time: '25 min', spice: 0, rating: 4.9, reviews: 203, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80', tags: ['gluten-free', 'chef-recommended', 'popular'], ingredients: ['sea bass', 'saffron', 'capers', 'fennel', 'lemon'], badge: 'Signature' },
  { id: 'm2', cat: 'mains', name: 'Wagyu Beef Tenderloin', desc: 'A5 Wagyu tenderloin, butter-basted with herbs, truffle jus, pomme purée, and seasonal vegetables.', price: 68, cal: 780, time: '30 min', spice: 0, rating: 5.0, reviews: 167, image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80', tags: ['gluten-free', 'chef-recommended'], ingredients: ['wagyu beef', 'truffle', 'herbs', 'butter', 'potato'], badge: 'Premium' },
  { id: 'm3', cat: 'mains', name: 'Wild Mushroom Risotto', desc: 'Creamy arborio with porcini, chanterelle, morel mushrooms, parmesan, and white truffle oil.', price: 28, cal: 620, time: '22 min', spice: 0, rating: 4.8, reviews: 119, image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80', tags: ['vegetarian', 'gluten-free'], ingredients: ['arborio', 'porcini', 'chanterelle', 'parmesan', 'truffle oil'], badge: '' },
  { id: 'm4', cat: 'mains', name: 'Duck Confit', desc: 'Slow-cooked duck leg with cherry gastrique, braised red cabbage, lentil salad, and crispy skin.', price: 42, cal: 690, time: '35 min', spice: 1, rating: 4.7, reviews: 88, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', tags: ['gluten-free', 'popular'], ingredients: ['duck', 'cherry', 'red cabbage', 'lentils', 'thyme'], badge: '' },

  // PIZZA
  { id: 'p1', cat: 'pizza', name: 'Margherita Classica', desc: 'San Marzano tomato, fior di latte mozzarella, fresh basil, extra virgin olive oil. Naples-inspired.', price: 22, cal: 840, time: '15 min', spice: 0, rating: 4.8, reviews: 234, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80', tags: ['vegetarian', 'popular'], ingredients: ['San Marzano tomato', 'mozzarella', 'basil', 'olive oil'], badge: 'Classic' },
  { id: 'p2', cat: 'pizza', name: 'Truffle Funghi', desc: 'White truffle cream base, mixed wild mushrooms, stracciatella, thyme, and shaved truffle.', price: 32, cal: 920, time: '18 min', spice: 0, rating: 4.9, reviews: 156, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80', tags: ['vegetarian', 'chef-recommended', 'popular'], ingredients: ['truffle cream', 'wild mushrooms', 'stracciatella', 'thyme'], badge: 'Chef\'s Pick' },
  { id: 'p3', cat: 'pizza', name: 'Nduja & Honey', desc: 'Spicy Calabrian nduja, fresh mozzarella, rocket, hot honey drizzle, and pecorino.', price: 28, cal: 960, time: '16 min', spice: 3, rating: 4.7, reviews: 91, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80', tags: ['spicy'], ingredients: ['nduja', 'mozzarella', 'rocket', 'honey', 'pecorino'], badge: 'Spicy' },
  { id: 'p4', cat: 'pizza', name: 'Prosciutto & Fig', desc: 'Gorgonzola base, San Daniele prosciutto, fresh figs, candied walnuts, and balsamic glaze.', price: 30, cal: 890, time: '17 min', spice: 0, rating: 4.8, reviews: 73, image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80', tags: ['popular'], ingredients: ['gorgonzola', 'prosciutto', 'fig', 'walnut', 'balsamic'], badge: '' },

  // BURGERS
  { id: 'b1', cat: 'burgers', name: 'The Signature Smash', desc: 'Double smash patty, American cheese, caramelized onions, signature sauce, brioche bun.', price: 19, cal: 1080, time: '12 min', spice: 1, rating: 4.9, reviews: 312, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', tags: ['popular', 'chef-recommended'], ingredients: ['beef patty', 'American cheese', 'caramelized onion', 'brioche', 'house sauce'], badge: 'Bestseller' },
  { id: 'b2', cat: 'burgers', name: 'Truffle Black Angus', desc: 'Black Angus beef, black truffle mayo, aged cheddar, crispy shallots, and arugula.', price: 26, cal: 1200, time: '14 min', spice: 0, rating: 4.8, reviews: 145, image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=600&q=80', tags: ['chef-recommended', 'popular'], ingredients: ['black angus', 'truffle mayo', 'cheddar', 'shallots', 'arugula'], badge: 'Premium' },
  { id: 'b3', cat: 'burgers', name: 'Spicy Nashville Chicken', desc: 'Crispy fried chicken, Nashville hot sauce, coleslaw, pickles, and honey butter.', price: 21, cal: 1150, time: '15 min', spice: 4, rating: 4.7, reviews: 198, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80', tags: ['spicy', 'popular'], ingredients: ['fried chicken', 'hot sauce', 'coleslaw', 'pickles', 'honey'], badge: 'Hot' },
  { id: 'b4', cat: 'burgers', name: 'Plant-Based Royale', desc: 'Beyond patty, vegan cheese, avocado, pickled jalapeños, and chipotle mayo on whole grain.', price: 20, cal: 880, time: '12 min', spice: 2, rating: 4.5, reviews: 67, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80', tags: ['vegan', 'spicy'], ingredients: ['Beyond patty', 'vegan cheese', 'avocado', 'jalapeño', 'chipotle'], badge: 'Vegan' },

  // PASTA
  { id: 'pa1', cat: 'pasta', name: 'Tagliatelle al Ragù', desc: 'Slow-braised Bolognese of beef, pork, and veal over hand-rolled tagliatelle. A classic done right.', price: 26, cal: 780, time: '20 min', spice: 0, rating: 4.9, reviews: 289, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80', tags: ['popular', 'chef-recommended'], ingredients: ['tagliatelle', 'beef', 'pork', 'veal', 'tomato', 'parmesan'], badge: 'Signature' },
  { id: 'pa2', cat: 'pasta', name: 'Cacio e Pepe', desc: 'Roman classic. Tonnarelli pasta, aged Pecorino Romano, Parmigiano, and cracked black pepper.', price: 22, cal: 720, time: '15 min', spice: 1, rating: 4.8, reviews: 167, image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&q=80', tags: ['vegetarian', 'popular'], ingredients: ['tonnarelli', 'pecorino', 'parmigiano', 'black pepper'], badge: 'Classic' },
  { id: 'pa3', cat: 'pasta', name: 'Lobster Linguine', desc: 'Fresh Maine lobster, cherry tomatoes, Calabrian chili, white wine, garlic, and linguine.', price: 44, cal: 890, time: '25 min', spice: 2, rating: 4.9, reviews: 112, image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600&q=80', tags: ['chef-recommended', 'spicy', 'popular'], ingredients: ['lobster', 'linguine', 'cherry tomato', 'white wine', 'Calabrian chili'], badge: 'Premium' },
  { id: 'pa4', cat: 'pasta', name: 'Spinach Gnocchi', desc: 'Pillowy spinach and ricotta gnocchi with sage brown butter, toasted pine nuts, and shaved parmesan.', price: 24, cal: 650, time: '18 min', spice: 0, rating: 4.7, reviews: 94, image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80', tags: ['vegetarian'], ingredients: ['gnocchi', 'spinach', 'ricotta', 'sage', 'pine nuts', 'parmesan'], badge: '' },

  // DESSERTS
  { id: 'd1', cat: 'desserts', name: 'Crème Brûlée', desc: 'Classic Tahitian vanilla custard with a perfectly caramelized sugar crust, seasonal berry coulis.', price: 12, cal: 480, time: '5 min', spice: 0, rating: 4.9, reviews: 178, image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80', tags: ['vegetarian', 'gluten-free', 'popular', 'chef-recommended'], ingredients: ['cream', 'vanilla', 'egg yolk', 'sugar', 'berries'], badge: 'Classic' },
  { id: 'd2', cat: 'desserts', name: 'Dark Chocolate Fondant', desc: '72% Valrhona chocolate with a molten center, vanilla ice cream and gold leaf garnish.', price: 14, cal: 560, time: '12 min', spice: 0, rating: 4.9, reviews: 234, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80', tags: ['vegetarian', 'popular', 'chef-recommended'], ingredients: ['Valrhona chocolate', 'butter', 'eggs', 'sugar', 'flour'], badge: 'Bestseller' },
  { id: 'd3', cat: 'desserts', name: 'Tiramisu', desc: 'Traditional recipe with mascarpone, espresso-soaked savoiardi, and dusted cocoa.', price: 13, cal: 510, time: '5 min', spice: 0, rating: 4.8, reviews: 143, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', tags: ['vegetarian', 'popular'], ingredients: ['mascarpone', 'espresso', 'savoiardi', 'cocoa', 'eggs'], badge: '' },

  // DRINKS
  { id: 'dr1', cat: 'drinks', name: 'Gold Negroni', desc: 'Hendricks gin, Campari, Mancino Rosso vermouth, orange bitters, gold shimmer.', price: 16, cal: 210, time: '3 min', spice: 0, rating: 4.8, reviews: 87, image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80', tags: ['popular', 'gluten-free'], ingredients: ['gin', 'Campari', 'vermouth', 'orange bitters'], badge: 'Signature' },
  { id: 'dr2', cat: 'drinks', name: 'Passion Mule', desc: 'Passion fruit, fresh ginger, lime, premium vodka, topped with spiced ginger beer.', price: 14, cal: 190, time: '3 min', spice: 1, rating: 4.7, reviews: 65, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', tags: ['gluten-free', 'popular'], ingredients: ['vodka', 'passion fruit', 'ginger beer', 'lime'], badge: '' },
  { id: 'dr3', cat: 'drinks', name: 'Matcha Ceremonial', desc: 'Ceremonial-grade Japanese matcha, oat milk, pure maple syrup, served over crystal ice.', price: 8, cal: 120, time: '4 min', spice: 0, rating: 4.9, reviews: 112, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80', tags: ['vegan', 'gluten-free', 'popular'], ingredients: ['matcha', 'oat milk', 'maple syrup', 'ice'], badge: 'Non-Alcoholic' },
];

// STATE
let currentCategory = 'all';
let currentFilters  = new Set();
let currentSort     = 'popular';
let searchQuery     = '';
let visibleItems    = [...menuItems];

// DOM REFS
const menuGrid     = document.getElementById('menu-grid');
const searchInput  = document.getElementById('menu-search');
const sortSelect   = document.getElementById('menu-sort');
const filterChips  = document.querySelectorAll('.filter-chip[data-filter]');
const categoryTabs = document.querySelectorAll('.category-tab[data-cat]');
const resultCount  = document.getElementById('result-count');

// FILTER & SORT
function applyFilters() {
  let items = [...menuItems];

  // Category
  if (currentCategory !== 'all') {
    items = items.filter(i => i.cat === currentCategory);
  }

  // Search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    items = items.filter(i =>
      i.name.toLowerCase().includes(q) ||
      i.desc.toLowerCase().includes(q) ||
      i.ingredients.some(ing => ing.toLowerCase().includes(q))
    );
  }

  // Dietary filters
  if (currentFilters.size > 0) {
    items = items.filter(i => [...currentFilters].every(f => i.tags.includes(f)));
  }

  // Sort
  switch (currentSort) {
    case 'popular':   items.sort((a, b) => b.reviews - a.reviews); break;
    case 'price-asc': items.sort((a, b) => a.price - b.price); break;
    case 'price-desc':items.sort((a, b) => b.price - a.price); break;
    case 'rating':    items.sort((a, b) => b.rating - a.rating); break;
    case 'newest':    items.reverse(); break;
  }

  visibleItems = items;
  renderMenuGrid(items);
}

// RENDER
function renderMenuGrid(items) {
  if (!menuGrid) return;

  if (resultCount) {
    resultCount.textContent = `${items.length} item${items.length !== 1 ? 's' : ''}`;
  }

  if (items.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:4rem 2rem;color:var(--text-muted)">
        <div style="margin-bottom:1rem;color:var(--clr-gold)">
          <svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>
        </div>
        <div style="font-family:var(--font-heading);font-size:var(--text-2xl);color:var(--text-secondary)">No dishes found</div>
        <div style="font-size:var(--text-sm);margin-top:0.5rem">Try adjusting your filters or search</div>
      </div>`;
    return;
  }

  menuGrid.innerHTML = items.map(item => buildMenuCard(item)).join('');

  // Re-observe for animations
  menuGrid.querySelectorAll('.menu-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });

  // Bind events
  menuGrid.querySelectorAll('.menu-card').forEach(card => {
    const id = card.dataset.id;
    card.querySelector('.menu-card-quick-view')?.addEventListener('click', e => {
      e.stopPropagation();
      openQuickView(id);
    });
    card.addEventListener('click', () => openQuickView(id));
    card.querySelector('.menu-card-add')?.addEventListener('click', e => {
      e.stopPropagation();
      const item = menuItems.find(i => i.id === id);
      if (item) {
        window.addToCart?.({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          variant: ''
        });
        const btn = e.currentTarget;
        btn.classList.add('added');
        btn.innerHTML = '<svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Added';
        setTimeout(() => {
          btn.classList.remove('added');
          btn.innerHTML = '<svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Add to Order';
        }, 2000);
      }
    });
    card.querySelector('.menu-card-favorite')?.addEventListener('click', e => {
      e.stopPropagation();
      const btn = e.currentTarget;
      btn.classList.toggle('liked');
      const isLiked = btn.classList.contains('liked');
      btn.setAttribute('aria-label', isLiked ? 'Remove from favorites' : 'Add to favorites');
      btn.setAttribute('aria-pressed', String(isLiked));
      if (isLiked) window.showToast?.('Added to favorites', 'success', 2000);
    });
  });
}

function buildMenuCard(item) {
  const spiceIndicator = item.spice > 0
    ? `<span class="menu-card-meta-item" style="color:var(--clr-burnt)" title="Spice level ${item.spice}/5"><svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> ${item.spice}/5</span>`
    : '';
  const tags = [];
  if (item.tags.includes('vegetarian')) tags.push('<span class="badge badge--olive">Veg</span>');
  if (item.tags.includes('vegan'))      tags.push('<span class="badge badge--olive">Vegan</span>');
  if (item.tags.includes('gluten-free'))tags.push('<span class="badge badge--cream">GF</span>');
  if (item.badge)                       tags.push(`<span class="badge badge--gold">${item.badge}</span>`);

  return `
    <article class="menu-card" data-id="${item.id}" tabindex="0" role="button"
      aria-label="${item.name} - $${item.price}">
      <div class="menu-card-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="menu-card-badges">${tags.join('')}</div>
        <button type="button" class="menu-card-favorite" aria-label="Add to favorites" aria-pressed="false">
          <svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        </button>
        <div class="menu-card-overlay">
          <button type="button" class="menu-card-quick-view" aria-label="Quick view ${item.name}">
            <svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg> Quick View
          </button>
        </div>
      </div>
      <div class="menu-card-body">
        <h3 class="menu-card-title">${item.name}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <div class="menu-card-meta">
          <span class="menu-card-meta-item"><svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${item.time}</span>
          <span class="menu-card-meta-item"><svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> ${item.cal} kcal</span>
          ${spiceIndicator}
          <span class="menu-card-meta-item" style="color:var(--clr-gold)">★ ${item.rating} (${item.reviews})</span>
        </div>
      </div>
      <div class="menu-card-footer">
        <div>
          <div class="menu-card-price">$${item.price}</div>
        </div>
        <button type="button" class="menu-card-add" aria-label="Add ${item.name} to order">
          <svg class="icon-svg icon-svg--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> Add to Order
        </button>
      </div>
    </article>`;
}

// QUICK VIEW MODAL
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose   = document.querySelector('.modal-close');
const modalAddBtn  = document.getElementById('modal-add-btn');

let currentModalItem = null;

function openQuickView(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item || !modalOverlay) return;
  currentModalItem = item;

  document.getElementById('modal-img').src = item.image;
  document.getElementById('modal-img').alt = item.name;
  document.getElementById('modal-category').textContent = item.cat.charAt(0).toUpperCase() + item.cat.slice(1);
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.desc;
  document.getElementById('modal-price').textContent = `$${item.price}`;
  document.getElementById('modal-cal').textContent = `${item.cal} kcal`;
  document.getElementById('modal-time').textContent = item.time;
  document.getElementById('modal-rating').textContent = `★ ${item.rating} (${item.reviews} reviews)`;
  document.getElementById('modal-ingredients').textContent = item.ingredients.join(', ');

  const spiceEl = document.getElementById('modal-spice');
  if (spiceEl) {
    spiceEl.innerHTML = Array.from({length: 5}, (_, i) =>
      `<span class="modal-spice-dot ${i < item.spice ? 'active' : ''}"></span>`
    ).join('');
  }

  const tagsEl = document.getElementById('modal-tags');
  if (tagsEl) {
    const tagMap = { vegetarian: 'Vegetarian', vegan: 'Vegan', 'gluten-free': 'Gluten Free', spicy: 'Spicy', popular: 'Popular', 'chef-recommended': 'Chef Pick' };
    tagsEl.innerHTML = item.tags.map(t => tagMap[t] ? `<span class="badge badge--cream">${tagMap[t]}</span>` : '').join('');
  }

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay?.classList.remove('open');
  document.body.style.overflow = '';
  currentModalItem = null;
}

modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

modalAddBtn?.addEventListener('click', () => {
  if (!currentModalItem) return;
  window.addToCart?.({
    id: currentModalItem.id,
    name: currentModalItem.name,
    price: currentModalItem.price,
    image: currentModalItem.image,
    variant: ''
  });
  closeModal();
  window.openCart?.();
});

// EVENT BINDING
// Category tabs
categoryTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentCategory = tab.dataset.cat;
    applyFilters();
  });
});

// Filter chips
filterChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chip.classList.toggle('active');
    if (currentFilters.has(filter)) {
      currentFilters.delete(filter);
    } else {
      currentFilters.add(filter);
    }
    applyFilters();
  });
});

// Sort
sortSelect?.addEventListener('change', () => {
  currentSort = sortSelect.value;
  applyFilters();
});

// Search
let searchTimeout;
searchInput?.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    searchQuery = searchInput.value.trim();
    applyFilters();
  }, 250);
});

// INIT
if (menuGrid) applyFilters();
