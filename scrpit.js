// --- UTILS ---
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// --- DATA ---
const randomImage = (seed, text, color = 'ff6347') =>
  `https://placehold.co/400x300/${color}/ffffff?text=${encodeURIComponent(text)}&font=lato&seed=${seed}`;

const randomPrice = (basePrice) => basePrice + (Math.random() * 4 - 2);

const baseMenu = [
  { id: 1, name: 'Margherita Pizza', category: 'Mains', price: 12.99, description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.', options: { size: [{ name: 'Small', price: 0 }, { name: 'Medium', price: 3 }, { name: 'Large', price: 5 }], extras: [{ name: 'Extra Cheese', price: 2 },{ name: 'Olives', price: 1.5 }] } },
  { id: 2, name: 'Classic Burger', category: 'Mains', price: 9.99, description: 'Juicy patty with lettuce, tomato, and our special sauce.', options: { extras: [{ name: 'Bacon', price: 2.5 }, { name: 'Extra Patty', price: 4 }] } },
  { id: 3, name: 'Caesar Salad', category: 'Starters', price: 7.50, description: 'Crisp romaine lettuce with Caesar dressing and croutons.', options: { extras: [{ name: 'Grilled Chicken', price: 3 }, { name: 'Shrimp', price: 4 }] } },
  { id: 4, name: 'Chocolate Lava Cake', category: 'Desserts', price: 6.99, description: 'Warm chocolate cake with a gooey molten center.', options: {} },
  { id: 5, name: 'Iced Coffee', category: 'Beverages', price: 3.99, description: 'Chilled coffee served over ice.', options: { size: [{ name: 'Regular', price: 0 }, { name: 'Large', price: 1 }] } },
  { id: 6, name: 'Spring Rolls', category: 'Starters', price: 5.99, description: 'Crispy vegetable spring rolls served with a sweet chili dip.', options: {} },
  { id: 7, name: 'Pasta Carbonara', category: 'Mains', price: 14.50, description: 'Spaghetti with a creamy egg-based sauce and pancetta.', options: {} },
  { id: 8, name: 'Tiramisu', category: 'Desserts', price: 7.99, description: 'A classic Italian dessert with coffee and mascarpone.', options: {} },
  { id: 9, name: 'Fresh Orange Juice', category: 'Beverages', price: 4.50, description: '100% freshly squeezed orange juice.', options: {} }
];

const generateMenu = (restaurantId, includedCategories) => {
  return baseMenu
    .filter(item => includedCategories.includes(item.category))
    .map(item => ({
      ...item,
      id: `${restaurantId}-${item.id}`,
      price: parseFloat(randomPrice(item.price).toFixed(2)),
      image: randomImage(`${restaurantId}-${item.name}`, item.name)
    }));
};

const restaurantsData = [
  { id: 'r1', name: 'THE PIZZA SHOP', cuisine: 'Italian', rating: 4.5, image: "https://mocobizscene.com/wp-content/uploads/2023/11/Small-Pizza-Shop-in-New-York.png", menu: generateMenu('r1', ['Mains', 'Starters', 'Beverages']) },
  { id: 'r2', name: 'BURGIR SHOP', cuisine: 'American', rating: 4.2, image: "https://tse3.mm.bing.net/th/id/OIP.5b1-dd_1uhO3W_fFuy9z8QHaEn?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3", menu: generateMenu('r2', ['Mains', 'Starters', 'Desserts']) },
  {
    id: 'r3', name: 'ROLL MANIA', cuisine: 'Japanese', rating: 4.8, image: "https://hungryforever.net/wp-content/uploads/2016/02/feature-image-delhi-rolls.jpg",
    menu: [
      { id: 'r3-10', name: 'California Roll', category: 'Mains', price: 11.50, description: 'Crab, avocado, and cucumber.', image: randomImage('r3-sushi', 'California Roll'), options: {} },
      { id: 'r3-11', name: 'Edamame', category: 'Starters', price: 5.00, description: 'Steamed and salted soybeans.', image: randomImage('r3-edamame', 'Edamame'), options: {} },
      ...generateMenu('r3', ['Beverages'])
    ]
  },
  { id: 'r4', name: 'THE COZY CAFE', cuisine: 'Cafe', rating: 4.6, image:"https://e1.pxfuel.com/desktop-wallpaper/518/511/desktop-wallpaper-american-coffee-shop-industrial-decor-backgrounds-mural-fresh-coffee-theme-wall-paper-3d-cafe-restaurant-wall-cloth.jpg", menu: generateMenu('r4', ['Starters', 'Desserts', 'Beverages']) }
];

const promoCodes = { SAVE10: 0.10, FREEBIE: 5 };

// --- UI refs ---
const restaurantsGrid = document.getElementById('restaurants-grid');
const menuGrid = document.getElementById('menu-grid');
const categoryFilters = document.getElementById('category-filters');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartSummaryContainer = document.getElementById('cart-summary');
const checkoutSummaryContainer = document.getElementById('checkout-summary');

// --- Views ---
function showView(viewName) {
  document.getElementById('restaurants-section').classList.toggle('hidden', viewName !== 'restaurants');
  document.getElementById('menu-section').classList.toggle('hidden', viewName !== 'menu');
}

function renderRestaurants(restaurants) {
  restaurantsGrid.innerHTML = restaurants.map(r => `
    <article class="restaurant-card" data-id="${r.id}">
      <img src="${r.image}" alt="${r.name}">
      <div class="restaurant-card-content">
        <h3>${r.name}</h3>
        <div class="restaurant-card-footer">
          <span>${r.cuisine}</span>
          <span class="rating"><i class="fas fa-star"></i> ${r.rating}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function renderMenuItems(menu, restaurantName, categories) {
  document.getElementById('menu-title').textContent = `${restaurantName}'s Menu`;
  menuGrid.innerHTML = '';
  menu.forEach(item => {
    const itemCard = document.createElement('article');
    itemCard.className = 'menu-item';
    itemCard.dataset.id = item.id;
    itemCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-item-content">
        <h3>${item.name}</h3>
        <p class="description">${item.description}</p>
        <div class="menu-item-footer">
          <span class="price">${formatCurrency(item.price)}</span>
          <button class="btn btn-primary add-to-cart-btn">Details</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(itemCard);
  });
  renderCategoryFilters(categories);
}

function renderCategoryFilters(categories) {
  categoryFilters.innerHTML = '<button class="filter-btn active" data-category="all">All</button>';
  categories.forEach(category => {
    const button = document.createElement('button');
    button.className = 'filter-btn';
    button.dataset.category = category;
    button.textContent = category;
    categoryFilters.appendChild(button);
  });
}

function renderItemModal(item) {
  const modalBody = document.getElementById('modal-body');
  let optionsHTML = '';
  if (item.options) {
    if (item.options.size) {
      optionsHTML += `
        <div class="options-group">
          <h4>Size</h4>
          ${item.options.size.map((s, i) => `
            <div class="option-item">
              <input type="radio" id="size-${s.name}" name="size" value="${s.name}" data-price="${s.price}" ${i===0 ? 'checked' : ''}>
              <label for="size-${s.name}">${s.name} (+${formatCurrency(s.price)})</label>
            </div>
          `).join('')}
        </div>
      `;
    }
    if (item.options.extras) {
      optionsHTML += `
        <div class="options-group">
          <h4>Extras</h4>
          ${item.options.extras.map(e => `
            <div class="option-item">
              <input type="checkbox" id="extra-${e.name}" name="extra" value="${e.name}" data-price="${e.price}">
              <label for="extra-${e.name}">${e.name} (+${formatCurrency(e.price)})</label>
            </div>
          `).join('')}
        </div>
      `;
    }
  }
  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <div class="modal-details">
      <h2>${item.name}</h2>
      <p>${item.description}</p>
      <form id="item-options-form">${optionsHTML}</form>
      <div class="modal-footer">
        <div class="quantity-control">
          <button type="button" class="quantity-btn" data-action="decrease">-</button>
          <input type="number" id="modal-quantity" value="1" min="1" readonly>
          <button type="button" class="quantity-btn" data-action="increase">+</button>
        </div>
        <span id="modal-price" class="modal-price">${formatCurrency(item.price)}</span>
      </div>
      <button id="modal-add-to-cart" class="btn btn-primary btn-block">Add to Cart</button>
    </div>
  `;
}

function updateModalPrice(basePrice) {
  let finalPrice = basePrice;
  const form = document.getElementById('item-options-form');
  if (!form) return;

  const size = form.querySelector('input[name="size"]:checked');
  if (size) finalPrice += parseFloat(size.dataset.price);

  const extras = form.querySelectorAll('input[name="extra"]:checked');
  extras.forEach(extra => finalPrice += parseFloat(extra.dataset.price));

  const quantity = parseInt(document.getElementById('modal-quantity').value);
  document.getElementById('modal-price').textContent = formatCurrency(finalPrice * quantity);
}

// --- CART ---
let cart = [];
const TAX_RATE = 0.08;
const DELIVERY_FEE = 5.00;

function loadCart() {
  const savedCart = localStorage.getItem('foodCart');
  cart = savedCart ? JSON.parse(savedCart) : [];
}
function saveCart() { localStorage.setItem('foodCart', JSON.stringify(cart)); }

function addToCart(item, quantity, selectedOptions) {
  const cartItemId = '_' + Math.random().toString(36).substr(2, 9);
  const newItem = { cartItemId, ...item, quantity, selectedOptions };
  cart.push(newItem);
  saveCart();
  showToast(`${item.name} added to cart!`);
}

function updateQuantity(cartItemId, newQuantity) {
  const itemIndex = cart.findIndex(item => item.cartItemId === cartItemId);
  if (itemIndex > -1) {
    if (newQuantity > 0) cart[itemIndex].quantity = newQuantity;
    else cart.splice(itemIndex, 1);
    saveCart();
  }
}

function removeFromCart(cartItemId) {
  cart = cart.filter(item => item.cartItemId !== cartItemId);
  saveCart();
}

function getCart() { return cart; }

function getCartTotals(promoDiscount = 0) {
  const subtotal = cart.reduce((total, item) => {
    let itemPrice = item.price;
    if (item.selectedOptions) {
      if (item.selectedOptions.size) itemPrice += item.selectedOptions.size.price;
      if (item.selectedOptions.extras) item.selectedOptions.extras.forEach(extra => { itemPrice += extra.price; });
    }
    return total + itemPrice * item.quantity;
  }, 0);

  const discountAmount = (typeof promoDiscount === 'number' && promoDiscount < 1)
    ? subtotal * promoDiscount
    : (promoDiscount || 0);

  const subtotalAfterDiscount = subtotal - discountAmount;
  const tax = subtotalAfterDiscount * TAX_RATE;
  const total = subtotalAfterDiscount + tax + DELIVERY_FEE;

  return {
    subtotal: formatCurrency(subtotal),
    discount: formatCurrency(discountAmount),
    tax: formatCurrency(tax),
    deliveryFee: formatCurrency(DELIVERY_FEE),
    total: formatCurrency(total),
    rawTotal: total
  };
}

function clearCart() { cart = []; saveCart(); }

// --- RENDER CART / CHECKOUT ---
function renderCart(promoDiscount = 0) {
  const cartData = getCart();
  cartBadge.textContent = cartData.reduce((sum, item) => sum + item.quantity, 0);

  if (cartData.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    cartSummaryContainer.innerHTML = '';
    return;
  }

  cartItemsContainer.innerHTML = cartData.map(item => {
    let optionsText = '';
    if (item.selectedOptions) {
      if (item.selectedOptions.size) optionsText += `Size: ${item.selectedOptions.size.name}`;
      if (item.selectedOptions.extras && item.selectedOptions.extras.length > 0) {
        optionsText += (optionsText ? ', ' : '') + `Extras: ${item.selectedOptions.extras.map(e => e.name).join(', ')}`;
      }
    }
    return `
      <div class="cart-item" data-id="${item.cartItemId}">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p class="item-options">${optionsText}</p>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-control">
            <button class="quantity-btn" data-action="decrease">-</button>
            <input type="number" class="item-quantity" value="${item.quantity}" min="1" readonly>
            <button class="quantity-btn" data-action="increase">+</button>
          </div>
          <button class="remove-item-btn" aria-label="Remove item">&times;</button>
        </div>
      </div>
    `;
  }).join('');

  const totals = getCartTotals(promoDiscount);
  cartSummaryContainer.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>${totals.subtotal}</span></div>
    ${promoDiscount > 0 ? `<div class="summary-row success-text"><span>Discount</span><span>-${totals.discount}</span></div>` : ''}
    <div class="summary-row"><span>Tax (8%)</span><span>${totals.tax}</span></div>
    <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee}</span></div>
    <div class="summary-row" id="cart-total"><strong>Total</strong><strong>${totals.total}</strong></div>
  `;
}

function renderCheckoutSummary(promoDiscount = 0) {
  const totals = getCartTotals(promoDiscount);
  const lines = getCart().map(item => `<p>${item.quantity} x ${item.name}</p>`).join('');
  checkoutSummaryContainer.innerHTML = `
    <h4>Order Summary</h4>
    ${lines}
    <hr>
    <p>Subtotal: ${totals.subtotal}</p>
    ${promoDiscount > 0 ? `<p class="success-text">Discount: -${totals.discount}</p>` : ''}
    <p>Tax: ${totals.tax}</p>
    <p>Delivery: ${totals.deliveryFee}</p>
    <h4>Total: ${totals.total}</h4>
  `;
}

// --- TOASTS & MODALS ---
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
function showModal(modalId) { document.getElementById(modalId).classList.add('visible'); }
function hideModal(modalId) { document.getElementById(modalId).classList.remove('visible'); }

// --- APP STATE ---
let currentRestaurant = null;
let currentItem = null;
let currentPromo = null;

// --- EVENT HANDLERS ---
function handleRestaurantSelect(e) {
  const card = e.target.closest('.restaurant-card');
  if (card) {
    const restaurantId = card.dataset.id;
    currentRestaurant = restaurantsData.find(r => r.id === restaurantId);
    if (currentRestaurant) {
      const categories = [...new Set(currentRestaurant.menu.map(item => item.category))];
      renderMenuItems(currentRestaurant.menu, currentRestaurant.name, categories);
      showView('menu');
      document.getElementById('search-bar').value = '';
    }
  }
}

function handleMenuItemSelect(e) {
  const itemCard = e.target.closest('.menu-item');
  if (itemCard) {
    const itemId = itemCard.dataset.id;
    currentItem = currentRestaurant.menu.find(item => item.id === itemId);
    if (currentItem) {
      renderItemModal(currentItem);
      showModal('item-modal');
    }
  }
}

function handleFilterAndSearch(e) {
  if (!currentRestaurant) return;

  if (e.target.matches('.filter-btn')) {
    const active = document.querySelector('#category-filters .filter-btn.active');
    if (active) active.classList.remove('active');
    e.target.classList.add('active');
  }
  const activeCategory = document.querySelector('#category-filters .filter-btn.active')?.dataset.category || 'all';
  const searchTerm = document.getElementById('search-bar').value.toLowerCase();

  const filteredMenu = currentRestaurant.menu.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  const grid = document.getElementById('menu-grid');
  grid.innerHTML = '';
  filteredMenu.forEach(item => {
    const itemCard = document.createElement('article');
    itemCard.className = 'menu-item';
    itemCard.dataset.id = item.id;
    itemCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-item-content">
        <h3>${item.name}</h3>
        <p class="description">${item.description}</p>
        <div class="menu-item-footer">
          <span class="price">${formatCurrency(item.price)}</span>
          <button class="btn btn-primary add-to-cart-btn">Details</button>
        </div>
      </div>
    `;
    grid.appendChild(itemCard);
  });
}

function handleModalClick(e) {
  if (e.target.classList.contains('modal-close-btn') || e.target.id === 'item-modal') {
    hideModal('item-modal');
  } else if (e.target.matches('.quantity-btn')) {
    const quantityInput = document.getElementById('modal-quantity');
    let quantity = parseInt(quantityInput.value);
    quantity = e.target.dataset.action === 'increase' ? quantity + 1 : Math.max(1, quantity - 1);
    quantityInput.value = quantity;
    updateModalPrice(currentItem.price);
  } else if (e.target.id === 'modal-add-to-cart') {
    const cartData = getCart();
    const firstItemRestaurantId = cartData.length > 0 ? cartData[0].id.split('-')[0] : null;
    if (firstItemRestaurantId && firstItemRestaurantId !== currentRestaurant.id) {
      showToast("You can only order from one restaurant at a time. Please clear your cart first.");
      return;
    }
    const quantity = parseInt(document.getElementById('modal-quantity').value);
    const form = document.getElementById('item-options-form');
    const selectedOptions = { size: null, extras: [] };

    if (form) {
      const sizeEl = form.querySelector('input[name="size"]:checked');
      if (sizeEl) selectedOptions.size = { name: sizeEl.value, price: parseFloat(sizeEl.dataset.price) };
      form.querySelectorAll('input[name="extra"]:checked').forEach(extra => {
        selectedOptions.extras.push({ name: extra.value, price: parseFloat(extra.dataset.price) });
      });
    }

    addToCart(currentItem, quantity, selectedOptions);
    renderCart(currentPromo);
    hideModal('item-modal');
  }
}

function handleCartDrawerClick(e) {
  const container = e.target.closest('.cart-item');
  const cartItemId = container?.dataset.id;
  if (!cartItemId) return;

  if (e.target.matches('.quantity-btn')) {
    const input = e.target.parentElement.querySelector('input');
    let quantity = parseInt(input.value);
    quantity = e.target.dataset.action === 'increase' ? quantity + 1 : quantity - 1;
    updateQuantity(cartItemId, quantity);
  } else if (e.target.matches('.remove-item-btn')) {
    removeFromCart(cartItemId);
  }
  renderCart(currentPromo);
}

function handleCheckout() {
  if (getCart().length === 0) {
    showToast("Your cart is empty.");
    return;
  }
  document.getElementById('cart-drawer').classList.remove('visible');
  renderCheckoutSummary(currentPromo);
  showModal('checkout-modal');
}

function toggleAddressField() {
  const addressGroup = document.getElementById('address-group');
  const isDelivery = document.getElementById('delivery').checked;
  addressGroup.style.display = isDelivery ? 'block' : 'none';
  document.getElementById('customer-address').required = isDelivery;
}

function handleApplyPromo() {
  const promoInput = document.getElementById('promo-code');
  const code = promoInput.value.toUpperCase();
  if (promoCodes[code]) {
    currentPromo = promoCodes[code];
    showToast("Promo code applied!");
    renderCart(currentPromo);
    renderCheckoutSummary(currentPromo);
  } else {
    showToast("Invalid promo code.");
    promoInput.value = '';
  }
}

function handleOrderSubmit(e) {
  e.preventDefault();
  const form = e.target;

  const order = {
    id: 'GO-' + generateId().slice(0, 8).toUpperCase(),
    timestamp: new Date().toLocaleString(),
    customer: {
      name: form['customer-name'].value,
      phone: form['customer-phone'].value,
      deliveryOption: form.deliveryOption.value,
      address: form['customer-address'].value
    },
    items: getCart(),
    totals: getCartTotals(currentPromo),
    restaurant: currentRestaurant.name,
  };

  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  clearCart();
  currentPromo = null;
  document.getElementById('promo-code').value = '';
  renderCart();

  hideModal('checkout-modal');
  document.getElementById('confirmation-body').innerHTML = `
    <h2>Thank You, ${order.customer.name}!</h2>
    <p>Your order from ${order.restaurant} has been placed.</p>
    <p><strong>Order ID:</strong> ${order.id}</p>
    <p><strong>Total:</strong> ${order.totals.total}</p>
  `;
  showModal('confirmation-modal');
  form.reset();
}

// --- INIT ---
function setupEventListeners() {
  document.getElementById('restaurants-grid').addEventListener('click', handleRestaurantSelect);
  document.getElementById('back-to-restaurants-btn').addEventListener('click', () => showView('restaurants'));
  document.getElementById('menu-grid').addEventListener('click', handleMenuItemSelect);
  document.getElementById('search-bar').addEventListener('input', handleFilterAndSearch);
  document.getElementById('category-filters').addEventListener('click', handleFilterAndSearch);

  const itemModal = document.getElementById('item-modal');
  itemModal.addEventListener('click', handleModalClick);
  itemModal.addEventListener('change', () => currentItem && updateModalPrice(currentItem.price));

  const cartDrawer = document.getElementById('cart-drawer');
  document.getElementById('cart-icon').addEventListener('click', () => cartDrawer.classList.add('visible'));
  document.getElementById('close-cart-btn').addEventListener('click', () => cartDrawer.classList.remove('visible'));
  cartDrawer.addEventListener('click', handleCartDrawerClick);

  const checkoutModal = document.getElementById('checkout-modal');
  document.getElementById('checkout-btn').addEventListener('click', handleCheckout);
  checkoutModal.addEventListener('click', e => {
    if (e.target.classList.contains('checkout-close-btn') || e.target.id === 'checkout-modal') {
      hideModal('checkout-modal');
    }
  });

  const checkoutForm = document.getElementById('checkout-form');
  checkoutForm.addEventListener('submit', handleOrderSubmit);
  checkoutForm.deliveryOption.forEach(radio => radio.addEventListener('change', toggleAddressField));

  document.getElementById('apply-promo-btn').addEventListener('click', handleApplyPromo);

  document.getElementById('confirmation-modal').addEventListener('click', e => {
    if (e.target.classList.contains('confirmation-close-btn') || e.target.id === 'confirmation-modal') {
      hideModal('confirmation-modal');
    }
  });
}

function init() {
  loadCart();
  renderRestaurants(restaurantsData);
  showView('restaurants');
  renderCart();
  setupEventListeners();
}

document.addEventListener('DOMContentLoaded', init);

/* ========== ORDER HISTORY FEATURE ========== */
const historyIcon   = document.getElementById('history-icon');
const historyDrawer = document.getElementById('history-drawer');
const historyList   = document.getElementById('history-list');
const closeHistory  = document.getElementById('close-history-btn');

historyIcon.addEventListener('click', () => {
  historyDrawer.classList.add('visible');
  renderHistory();
});
closeHistory.addEventListener('click', () => historyDrawer.classList.remove('visible'));

function getOrders() {
  return JSON.parse(localStorage.getItem('orders') || '[]');
}

function saveOrders(arr) {
  localStorage.setItem('orders', JSON.stringify(arr));
}

function cancelOrder(id) {
  let orders = getOrders();
  const idx  = orders.findIndex(o => o.id === id);
  if (idx === -1) return;
  if (orders[idx].status === 'Cancelled') {
    showToast('Order already cancelled');
    return;
  }
  orders[idx].status = 'Cancelled';
  saveOrders(orders);
  renderHistory();
  showToast('Order cancelled');
}

function trackOrder(id) {
  const orders = getOrders();
  const order  = orders.find(o => o.id === id);
  if (!order) return;
  // super-simple simulation
  const statuses = ['Received', 'Preparing', 'On the way', 'Delivered'];
  const current  = statuses.indexOf(order.status);
  if (current >= statuses.length - 1) return;
  order.status = statuses[current + 1];
  saveOrders(orders);
  renderHistory();
  showToast(`Order ${order.status}`);   // <-- NOW SHOWS REAL STATUS
}

function renderHistory() {
  const orders = getOrders().reverse(); // newest first
  if (!orders.length) {
    historyList.innerHTML = '<p style="text-align:center;padding:2rem 0;">No orders yet.</p>';
    return;
  }
  historyList.innerHTML = orders.map(o => {
    const items = o.items.map(i => `<li>${i.quantity} × ${i.name}</li>`).join('');
    return `
      <div class="history-card">
        <div class="history-head">
          <strong>${o.restaurant}</strong> — ${o.id}<br>
          <small>${o.timestamp}</small>
        </div>
        <ul class="history-items">${items}</ul>
        <div class="history-foot">
          <span class="history-status status-${o.status?.replace(' ','')}">${o.status || 'Received'}</span>
          <span class="history-total">${o.totals.total}</span>
        </div>
        <div class="history-actions">
          <button class="btn btn-primary" onclick="trackOrder('${o.id}')">Track</button>
          <button class="btn" onclick="cancelOrder('${o.id}')"
            ${o.status==='Cancelled'||o.status==='Delivered'?'disabled':''}>Cancel</button>
        </div>
      </div>`;
  }).join('');
}
