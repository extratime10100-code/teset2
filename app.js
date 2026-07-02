// ============================================================
// DATA
// ============================================================
const WATCHES = [
  {
    id: 1,
    name: "Tissot PRX",
    sub: "STEEL BEAST",
    price: 400,
    badge: "STEEL",
    img: "Tissot PRX.jpg",
  },
  {
    id: 2,
    name: "Tissot Leather",
    sub: "CLASSIC REVIVAL",
    price: 650,
    badge: "CLASSIC",
    img: "Tissot Lather.jpg",
  },
  {
    id: 3,
    name: "PAILY PHILIPPE",
    sub: "CAPTAIN LUXURY",
    price: 650,
    badge: "LUXURY",
    img: "Patek Rubber.jpg",
  },
  {
    id: 4,
    name: "Landa Dollar",
    sub: "CLASSIC STEEL",
    price: 450,
    badge: "LIMITED",
    img: "Landa Dollar.jpg",
  },
  {
    id: 5,
    name: "Lacoste",
    sub: "MAESTRO BROWN",
    price: 650,
    badge: "NEW",
    img: "Lacoste.jpg",
  },
  {
    id: 6,
    name: "CARTIER",
    sub: "CLASSIC EDITION",
    price: 350,
    badge: "CLASSIC",
    img: "Catier.jpg",
  },
  {
    id: 7,
    name: "Casio",
    sub: "BLACK GOLD",
    price: 450,
    badge: "LTD",
    img: "Casio.jpg",
  },
];

// ============================================================
// CART STATE
// ============================================================
let cart = [];

// ============================================================
// INTRO
// ============================================================
function runIntro() {
  const intro = document.getElementById("netflixIntro");
  const store = document.getElementById("mainStore");
  setTimeout(() => {
    intro.classList.add("fade-out");
    setTimeout(() => {
      intro.style.display = "none";
      store.classList.remove("hidden");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          store.classList.add("visible");
          document.body.style.overflow = "auto";
          window.scrollTo(0, 0);
        });
      });
    }, 700);
  }, 2600);
}

// ============================================================
// RENDER PRODUCTS
// ============================================================
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  WATCHES.forEach((w, i) => {
    const card = document.createElement("div");
    card.className = "watch-card";
    card.style.animationDelay = `${i * 0.08}s`;
    card.dataset.id = w.id;
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${w.img}" alt="${w.name}" loading="lazy" />
        <div class="card-badge">${w.badge}</div>
      </div>
      <div class="card-body">
        <div class="card-name">${w.name}</div>
        <div class="card-sub">${w.sub}</div>
        <div class="card-footer">
          <div class="card-price">${w.price} <span>جنيه</span></div>
          <button class="card-btn" data-id="${w.id}">أضف للسلة</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-btn");
    if (btn) {
      const id = parseInt(btn.dataset.id);
      const watch = WATCHES.find((w) => w.id === id);
      if (watch) addToCart(watch);
    }
  });
}

// ============================================================
// CART FUNCTIONS
// ============================================================
function addToCart(watch) {
  const existing = cart.find((item) => item.id === watch.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...watch, qty: 1 });
  }
  updateCartUI();
  // Button feedback
  const btns = document.querySelectorAll(".card-btn");
  btns.forEach((btn) => {
    if (parseInt(btn.dataset.id) === watch.id) {
      btn.textContent = "✓ مضاف";
      btn.classList.add("added");
      setTimeout(() => {
        btn.textContent = "أضف للسلة";
        btn.classList.remove("added");
      }, 1500);
    }
  });
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");
  const footerEl = document.getElementById("cartFooter");
  const totalEl = document.getElementById("cartTotal");

  countEl.textContent = getCartCount();

  if (cart.length === 0) {
    emptyEl.style.display = "block";
    itemsEl.style.display = "none";
    footerEl.style.display = "none";
    return;
  }

  emptyEl.style.display = "none";
  itemsEl.style.display = "flex";
  footerEl.style.display = "block";

  itemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img">
        <img src="${item.img}" alt="${item.name}" />
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price} جنيه</div>
        <div class="cart-item-qty">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `,
    )
    .join("");

  totalEl.innerHTML = `${getCartTotal()} <small>جنيه</small>`;
}

// ============================================================
// SIDEBAR / CART TOGGLES
// ============================================================
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("active");
  document.body.style.overflow = sidebar.classList.contains("open")
    ? "hidden"
    : "auto";
}

function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  cartSidebar.classList.toggle("open");
  overlay.classList.toggle("active");
  document.body.style.overflow = cartSidebar.classList.contains("open")
    ? "hidden"
    : "auto";
}

function openCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  cartSidebar.classList.add("open");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// ============================================================
// CHECKOUT
// ============================================================
function openCheckout() {
  if (cart.length === 0) return;
  const modal = document.getElementById("checkoutModal");
  const summary = document.getElementById("checkoutSummary");
  modal.classList.add("open");

  // Build summary
  summary.innerHTML =
    cart
      .map(
        (item) => `
    <div class="summary-item">
      <span>${item.name} × ${item.qty}</span>
      <span>${item.price * item.qty} جنيه</span>
    </div>
  `,
      )
      .join("") +
    `
    <div class="summary-item summary-total">
      <span>الإجمالي</span>
      <span>${getCartTotal()} جنيه</span>
    </div>
  `;
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
}

// ============================================================
// CHECKOUT FORM SUBMIT → WhatsApp
// ============================================================
function setupCheckout() {
  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const notes = document.getElementById("customerNotes").value.trim();

    if (!name || !address || !phone) {
      alert("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    // Build order message
    let message = `🛒 *طلب جديد من Extra Time 90*%0A%0A`;
    message += `👤 *الاسم:* ${name}%0A`;
    message += `📍 *العنوان:* ${address}%0A`;
    message += `📱 *الهاتف:* ${phone}%0A`;
    if (notes) message += `📝 *ملاحظات:* ${notes}%0A%0A`;
    message += `🕐 *المنتجات:*%0A`;
    cart.forEach((item) => {
      message += `- ${item.name} (${item.sub}) × ${item.qty} = ${item.price * item.qty} جنيه%0A`;
    });
    message += `%0A💰 *الإجمالي:* ${getCartTotal()} جنيه`;

    // Redirect to WhatsApp
    const url = `https://wa.me/201060924925?text=${message}`;
    window.open(url, "_blank");

    // Clear cart and show thank you
    cart = [];
    updateCartUI();
    closeCheckout();
    document.getElementById("checkoutModal").classList.remove("open");
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("cartOverlay").classList.remove("active");
    document.body.style.overflow = "auto";

    // Show thank you modal
    document.getElementById("thankYouModal").classList.add("open");
  });
}

// ============================================================
// THANK YOU MODAL
// ============================================================
function closeThankYou() {
  document.getElementById("thankYouModal").classList.remove("open");
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
}

// ============================================================
// NAVBAR SCROLL
// ============================================================
function initNavbar() {
  const nav = document.querySelector(".navbar");
  window.addEventListener(
    "scroll",
    () => {
      nav.classList.toggle("nav-scrolled", window.scrollY > 60);
    },
    { passive: true },
  );
}

// ============================================================
// SCROLL TO COLLECTION
// ============================================================
function initScrollBtn() {
  const btn = document.getElementById("scrollToCollectionBtn");
  btn?.addEventListener("click", () => {
    document
      .getElementById("catalog")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// ============================================================
// CURSOR GLOW (Desktop)
// ============================================================
function initCursorGlow() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const g = document.createElement("div");
  g.style.cssText =
    "position:fixed;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(245,197,24,0.03) 0%,transparent 70%);pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:left 0.08s,top 0.08s;";
  document.body.appendChild(g);
  document.addEventListener(
    "mousemove",
    (e) => {
      g.style.left = e.clientX + "px";
      g.style.top = e.clientY + "px";
    },
    { passive: true },
  );
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.overflow = "hidden";
  runIntro();
  renderProducts();
  initReveal();
  initNavbar();
  initScrollBtn();
  initCursorGlow();
  setupCheckout();

  // Sidebar
  document.getElementById("navToggle").addEventListener("click", toggleSidebar);
  document
    .getElementById("sidebarClose")
    .addEventListener("click", toggleSidebar);
  document
    .getElementById("sidebarOverlay")
    .addEventListener("click", toggleSidebar);

  // Cart
  document.getElementById("cartToggle").addEventListener("click", toggleCart);
  document.getElementById("cartClose").addEventListener("click", toggleCart);
  document.getElementById("cartOverlay").addEventListener("click", toggleCart);

  // Checkout
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", openCheckout);
  document
    .getElementById("checkoutClose")
    .addEventListener("click", closeCheckout);
  document.getElementById("checkoutModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeCheckout();
  });

  // Thank You
  document
    .getElementById("thankYouClose")
    .addEventListener("click", closeThankYou);
  document.getElementById("thankYouModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeThankYou();
  });

  // Close modals with Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("checkoutModal").classList.remove("open");
      document.getElementById("thankYouModal").classList.remove("open");
      document.getElementById("sidebar").classList.remove("open");
      document.getElementById("sidebarOverlay").classList.remove("active");
      document.getElementById("cartSidebar").classList.remove("open");
      document.getElementById("cartOverlay").classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });

  // Sidebar link click - close sidebar
  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (!link.classList.contains("disabled")) {
        toggleSidebar();
      }
    });
  });
});
