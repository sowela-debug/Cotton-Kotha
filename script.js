const STORE_CONFIG = {
  brandName: "CottonKotha",
  currency: "BDT",
  whatsappNumber: "REPLACE_WITH_BUSINESS_NUMBER",
  deliveryCharge: 0
};

const products = [
  {
    id: "essential-oversized-tee",
    name: "Essential Oversized Tee",
    category: "Oversized Tees",
    price: 650,
    description: "A relaxed oversized fit with breathable cotton comfort for everyday wear.",
    image: "assets/products/oversized-tee.svg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Teal", value: "#175058" },
      { name: "Ivory", value: "#F4EFE5" },
      { name: "Forest Green", value: "#163D36" }
    ],
    badge: "New"
  },
  {
    id: "classic-cotton-crewneck",
    name: "Classic Cotton Crewneck",
    category: "Classic Cotton Tees",
    price: 450,
    description: "Timeless everyday cotton with a clean finish and easy layering fit.",
    image: "assets/products/classic-crewneck.svg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Warm Ivory", value: "#F4EFE5" },
      { name: "Charcoal", value: "#2B2B2B" },
      { name: "Olive", value: "#6D7C5A" }
    ],
    badge: "Popular"
  },
  {
    id: "midnight-graphic-tee",
    name: "Midnight Graphic Tee",
    category: "Graphic Tees",
    price: 750,
    description: "A bold graphic statement piece designed for standout casual looks.",
    image: "assets/products/graphic-tee.svg",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Midnight", value: "#1A2026" },
      { name: "Stone", value: "#C7B9A5" },
      { name: "Graphite", value: "#37424D" }
    ],
    badge: "Graphic"
  },
  {
    id: "forest-minimal-tee",
    name: "Forest Minimal Tee",
    category: "Minimalist Essentials",
    price: 550,
    description: "A refined, minimalist tee in a rich forest hue built for easy styling.",
    image: "assets/products/minimal-tee.svg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Forest Green", value: "#163D36" },
      { name: "Cream", value: "#F6F1E8" },
      { name: "Stone", value: "#A9A18D" }
    ],
    badge: "Fresh"
  },
  {
    id: "everyday-ivory-tee",
    name: "Everyday Ivory Tee",
    category: "Classic Cotton Tees",
    price: 500,
    description: "Soft ivory essentials made for simple layering and daily comfort.",
    image: "assets/products/everyday-ivory.svg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Ivory", value: "#F4EFE5" },
      { name: "Soft Beige", value: "#E2D7C5" },
      { name: "Sand", value: "#D0C3A5" }
    ],
    badge: "Best"
  },
  {
    id: "urban-statement-tee",
    name: "Urban Statement Tee",
    category: "Graphic Tees",
    price: 700,
    description: "A statement design with a clean cut and easy urban styling.",
    image: "assets/products/urban-statement.svg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Forest", value: "#163D36" },
      { name: "Sand", value: "#DDBB8E" },
      { name: "Ink", value: "#1B2430" }
    ],
    badge: "Trend"
  },
  {
    id: "relaxed-fit-basic",
    name: "Relaxed Fit Basic",
    category: "Minimalist Essentials",
    price: 600,
    description: "A dependable everyday basic with relaxed proportions and soft handfeel.",
    image: "assets/products/relaxed-basic.svg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Ash", value: "#A7AEAA" },
      { name: "Cream", value: "#F9F3EC" },
      { name: "Moss", value: "#5C6E5D" }
    ],
    badge: "Core"
  },
  {
    id: "signature-cottonkotha-tee",
    name: "Signature CottonKotha Tee",
    category: "Oversized Tees",
    price: 800,
    description: "The signature silhouette that balances premium comfort with refined style.",
    image: "assets/products/signature-tee.svg",
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Deep Teal", value: "#175058" },
      { name: "Warm Ivory", value: "#F4EFE5" },
      { name: "Coffee", value: "#4E3A2D" }
    ],
    badge: "Signature"
  }
];

const productFilters = ["all", "Oversized Tees", "Classic Cotton Tees", "Graphic Tees", "Minimalist Essentials"];
const cartStorageKey = "cottonkotha-cart";
let cart = loadCart();
const state = {
  activeCategory: "all",
  sort: "featured",
  search: "",
  modalProductId: null,
  modalSize: "",
  modalColor: "",
  modalQuantity: 1
};

const productGrid = document.getElementById("productGrid");
const productFiltersEl = document.getElementById("productFilters");
const productSearch = document.getElementById("productSearch");
const productSort = document.getElementById("productSort");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const emptyCartEl = document.getElementById("emptyCart");
const cartCountEl = document.getElementById("cartCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDeliveryEl = document.getElementById("cartDelivery");
const cartTotalEl = document.getElementById("cartTotal");
const cartStatusEl = document.getElementById("cartStatus");
const quickViewModal = document.getElementById("quickViewModal");
const quickViewImage = document.getElementById("quickViewImage");
const quickViewTitle = document.getElementById("quickViewTitle");
const quickViewPrice = document.getElementById("quickViewPrice");
const quickViewDescription = document.getElementById("quickViewDescription");
const quickViewSizes = document.getElementById("quickViewSizes");
const quickViewColors = document.getElementById("quickViewColors");
const quickViewQuantity = document.getElementById("quickViewQuantity");
const footerWhatsAppLink = document.getElementById("footerWhatsAppLink");
const yearEl = document.getElementById("year");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const headerSearchButton = document.getElementById("headerSearchButton");

yearEl.textContent = new Date().getFullYear();
renderFilters();
renderProducts();
renderCart();
updateWhatsAppFooterLink();

productSearch.addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});

productSort.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

productFiltersEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  state.activeCategory = button.dataset.category;
  renderFilters();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  if (action === "quick-view") {
    openQuickView(id);
  }

  if (action === "add-default") {
    const product = getProductById(id);
    const defaultSize = product.sizes[0] || "";
    const defaultColor = product.colors[0]?.name || "";
    addToCart(product.id, defaultSize, defaultColor, 1);
  }
});

document.querySelector("#cartToggle").addEventListener("click", () => {
  toggleCart(true);
});

document.getElementById("closeCart").addEventListener("click", () => {
  toggleCart(false);
});

cartOverlay.addEventListener("click", () => {
  toggleCart(false);
});

cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-cart-action]");
  if (!button) return;

  const { cartAction, id, size, color } = button.dataset;
  if (!id) return;

  const item = cart.find((product) => product.id === id && product.size === size && product.color === color);
  if (!item) return;

  if (cartAction === "increase") {
    item.quantity += 1;
  }

  if (cartAction === "decrease") {
    item.quantity -= 1;
  }

  if (cartAction === "remove") {
    cart = cart.filter((product) => !(product.id === id && product.size === size && product.color === color));
  }

  if (item && item.quantity <= 0 && cartAction !== "remove") {
    cart = cart.filter((product) => !(product.id === id && product.size === size && product.color === color));
  }

  saveCart();
  renderCart();
  announceCartStatus();
});

document.getElementById("whatsappOrderButton").addEventListener("click", () => {
  openWhatsAppOrder();
});

headerSearchButton.addEventListener("click", () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  productSearch.focus();
  productSearch.select();
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  mobileMenu.hidden = isExpanded;
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});

window.addEventListener("scroll", () => {
  document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 12);
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    const faqId = button.getAttribute("aria-controls");
    const panel = document.getElementById(faqId);

    document.querySelectorAll(".faq-question").forEach((item) => {
      item.setAttribute("aria-expanded", "false");
    });

    document.querySelectorAll(".faq-answer").forEach((answer) => {
      answer.hidden = true;
    });

    if (!isExpanded && panel) {
      button.setAttribute("aria-expanded", "true");
      panel.hidden = false;
    }
  });
});

document.querySelectorAll(".text-link[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.dataset.category;
    const target = document.getElementById("products");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    state.activeCategory = category;
    renderFilters();
    renderProducts();
  });
});

quickViewModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeQuickView();
  }
});

document.getElementById("closeQuickView").addEventListener("click", () => {
  closeQuickView();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (quickViewModal.classList.contains("open")) {
      closeQuickView();
    }
    if (cartDrawer.classList.contains("open")) {
      toggleCart(false);
    }
  }
});

quickViewSizes.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-size]");
  if (!button) return;
  state.modalSize = button.dataset.size;
  renderModalSelection();
});

quickViewColors.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-color]");
  if (!button) return;
  state.modalColor = button.dataset.color;
  renderModalSelection();
});

document.querySelector("[data-quantity-action='decrease']").addEventListener("click", () => {
  const value = Number(quickViewQuantity.value || 1);
  state.modalQuantity = Math.max(1, value - 1);
  quickViewQuantity.value = String(state.modalQuantity);
});

document.querySelector("[data-quantity-action='increase']").addEventListener("click", () => {
  const value = Number(quickViewQuantity.value || 1);
  state.modalQuantity = value + 1;
  quickViewQuantity.value = String(state.modalQuantity);
});

quickViewQuantity.addEventListener("input", (event) => {
  const parsed = Number(event.target.value);
  state.modalQuantity = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  quickViewQuantity.value = String(state.modalQuantity);
});

document.getElementById("addToCartFromModal").addEventListener("click", () => {
  if (!state.modalProductId) return;

  const product = getProductById(state.modalProductId);
  if (!product) return;

  if (product.sizes.length && !state.modalSize) {
    announceCartStatus("Please select a size before adding this product to the cart.");
    return;
  }

  if (product.colors.length && !state.modalColor) {
    announceCartStatus("Please select a color before adding this product to the cart.");
    return;
  }

  addToCart(product.id, state.modalSize || product.sizes[0], state.modalColor || product.colors[0].name, state.modalQuantity || 1);
  closeQuickView();
});

function renderFilters() {
  productFiltersEl.innerHTML = productFilters
    .map((category) => {
      const isActive = state.activeCategory === category;
      const label = category === "all" ? "All" : category;
      return `
        <button
          class="filter-pill ${isActive ? "active" : ""}"
          type="button"
          data-category="${category}"
          aria-pressed="${isActive}"
        >
          ${label}
        </button>
      `;
    })
    .join("");
}

function renderProducts() {
  const query = state.search.toLowerCase();
  let filtered = products.filter((product) => {
    const matchesCategory = state.activeCategory === "all" || product.category === state.activeCategory;
    const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  switch (state.sort) {
    case "price-asc":
      filtered = [...filtered].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered = [...filtered].sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      filtered = [...filtered].sort((a, b) => {
        const badgeOrder = { New: 0, Popular: 1, Graphic: 2, Fresh: 3, Best: 4, Trend: 5, Core: 6, Signature: 7 };
        return (badgeOrder[a.badge] ?? 99) - (badgeOrder[b.badge] ?? 99);
      });
  }

  if (!filtered.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h3>No products match your search.</h3>
        <p>Try another category or a different keyword.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((product) => {
      const sizes = product.sizes.slice(0, 4).join(" • ");
      const swatches = product.colors
        .map((color) => `<span class="color-swatch" style="background:${color.value}" title="${color.name}" aria-label="${color.name}"></span>`)
        .join("");

      return `
        <article class="product-card" aria-label="${product.name}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name} product image" loading="lazy" />
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          </div>
          <div class="product-content">
            <div class="product-header">
              <h3>${product.name}</h3>
              <p class="product-price">${formatBDT(product.price)}</p>
            </div>

            <p class="product-desc">${product.description}</p>

            <div class="swatch-list" aria-label="Available colors for ${product.name}">${swatches}</div>
            <div class="size-list" aria-label="Available sizes for ${product.name}">${sizes}</div>

            <div class="product-actions">
              <button type="button" class="product-quick-view" data-action="quick-view" data-id="${product.id}">Quick View</button>
              <button type="button" class="btn btn-primary product-add" data-action="add-default" data-id="${product.id}">Add to Cart</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function getProductById(productId) {
  return products.find((product) => product.id === productId) || null;
}

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  state.modalProductId = product.id;
  state.modalSize = product.sizes[0] || "";
  state.modalColor = product.colors[0]?.name || "";
  state.modalQuantity = 1;

  quickViewImage.src = product.image;
  quickViewImage.alt = `${product.name} product image`;
  quickViewTitle.textContent = product.name;
  quickViewPrice.textContent = formatBDT(product.price);
  quickViewDescription.textContent = product.description;
  quickViewQuantity.value = String(state.modalQuantity);

  quickViewSizes.innerHTML = product.sizes
    .map((size) => `<button type="button" class="size-option ${size === state.modalSize ? "active" : ""}" data-size="${size}">${size}</button>`)
    .join("");

  quickViewColors.innerHTML = product.colors
    .map(
      (color) => `
        <button type="button" class="color-option ${color.name === state.modalColor ? "active" : ""}" data-color="${color.name}">
          <span class="color-dot" style="background:${color.value}"></span>
          ${color.name}
        </button>
      `
    )
    .join("");

  quickViewModal.classList.add("open");
  quickViewModal.setAttribute("aria-hidden", "false");
}

function closeQuickView() {
  quickViewModal.classList.remove("open");
  quickViewModal.setAttribute("aria-hidden", "true");
  state.modalProductId = null;
  state.modalSize = "";
  state.modalColor = "";
  state.modalQuantity = 1;
}

function renderModalSelection() {
  if (!state.modalProductId) return;
  const product = getProductById(state.modalProductId);
  if (!product) return;

  quickViewSizes.querySelectorAll("button[data-size]").forEach((button) => {
    const isSelected = button.dataset.size === state.modalSize;
    button.classList.toggle("active", isSelected);
  });

  quickViewColors.querySelectorAll("button[data-color]").forEach((button) => {
    const isSelected = button.dataset.color === state.modalColor;
    button.classList.toggle("active", isSelected);
  });
}

function loadCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
    return Array.isArray(storedCart) ? storedCart : [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
}

function addToCart(productId, size, color, quantity) {
  const product = getProductById(productId);
  if (!product) return;

  const safeSize = size || product.sizes[0] || "";
  const safeColor = color || product.colors[0]?.name || "";
  const parsedQuantity = Number(quantity) > 0 ? Number(quantity) : 1;

  const existingItem = cart.find((item) => item.id === productId && item.size === safeSize && item.color === safeColor);
  if (existingItem) {
    existingItem.quantity += parsedQuantity;
  } else {
    cart.push({
      id: productId,
      size: safeSize,
      color: safeColor,
      quantity: parsedQuantity
    });
  }

  saveCart();
  renderCart();
  announceCartStatus(`${product.name} added to your cart.`);
  toggleCart(true);
}

function renderCart() {
  const subtotal = cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    if (!product) return sum;
    return sum + product.price * item.quantity;
  }, 0);

  cartCountEl.textContent = String(cart.reduce((total, item) => total + item.quantity, 0));
  const deliveryAmount = Number(STORE_CONFIG.deliveryCharge) || 0;
  const total = subtotal + deliveryAmount;

  if (!cart.length) {
    cartItemsEl.innerHTML = "";
    emptyCartEl.hidden = false;
  } else {
    emptyCartEl.hidden = true;
    cartItemsEl.innerHTML = cart
      .map((item) => {
        const product = getProductById(item.id);
        if (!product) return "";

        return `
          <article class="cart-item" aria-label="${product.name} in cart">
            <img src="${product.image}" alt="${product.name}" />
            <div class="cart-item-details">
              <h4>${product.name}</h4>
              <p>${item.size} / ${item.color}</p>
              <div class="cart-item-row">
                <div class="quantity-control" aria-label="Adjust quantity">
                  <button type="button" data-cart-action="decrease" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}" aria-label="Decrease quantity">−</button>
                  <input type="number" value="${item.quantity}" aria-label="Quantity" readonly />
                  <button type="button" data-cart-action="increase" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}" aria-label="Increase quantity">+</button>
                </div>
                <strong>${formatBDT(product.price * item.quantity)}</strong>
              </div>
              <button type="button" class="cart-item-remove" data-cart-action="remove" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">Remove</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  cartSubtotalEl.textContent = formatBDT(subtotal);
  cartDeliveryEl.textContent = deliveryAmount > 0 ? formatBDT(deliveryAmount) : "To be confirmed";
  cartTotalEl.textContent = formatBDT(total);
}

function toggleCart(forceOpen) {
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !cartDrawer.classList.contains("open");
  cartDrawer.classList.toggle("open", shouldOpen);
  cartOverlay.hidden = !shouldOpen;
  cartDrawer.setAttribute("aria-hidden", String(!shouldOpen));
}

function formatBDT(amount) {
  return `৳${Number(amount).toLocaleString("en-BD")}`;
}

function announceCartStatus(message = "Cart updated.") {
  cartStatusEl.textContent = message;
}

function openWhatsAppOrder() {
  if (!cart.length) {
    announceCartStatus("Your cart is empty. Add products before placing an order.");
    toggleCart(true);
    return;
  }

  const missingNumber = !STORE_CONFIG.whatsappNumber || STORE_CONFIG.whatsappNumber.includes("REPLACE_") || STORE_CONFIG.whatsappNumber === "REPLACE_WITH_BUSINESS_NUMBER";
  if (missingNumber) {
    announceCartStatus("WhatsApp number is not configured yet. Update STORE_CONFIG.whatsappNumber in script.js before testing the order flow.");
    return;
  }

  let subtotal = 0;
  const lines = [
    `Hello ${STORE_CONFIG.brandName}! I would like to place an order.`,
    "",
    "Products:"
  ];

  cart.forEach((item) => {
    const product = getProductById(item.id);
    if (!product) return;

    subtotal += product.price * item.quantity;
    lines.push(`- ${product.name}`);
    lines.push(`  Size: ${item.size}`);
    lines.push(`  Color: ${item.color}`);
    lines.push(`  Quantity: ${item.quantity}`);
    lines.push(`  Price: ${formatBDT(product.price)} each`);
  });

  const deliveryCharge = Number(STORE_CONFIG.deliveryCharge) || 0;
  const estimatedTotal = subtotal + deliveryCharge;
  const deliveryText = deliveryCharge > 0 ? formatBDT(deliveryCharge) : "To be confirmed";

  lines.push("");
  lines.push(`Subtotal: ${formatBDT(subtotal)}`);
  lines.push(`Delivery: ${deliveryText}`);
  lines.push(`Estimated total: ${formatBDT(estimatedTotal)}`);
  lines.push("");
  lines.push("Please confirm availability, delivery charge, and payment details.");

  const message = lines.join("\n");
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  announceCartStatus("Opening WhatsApp with your order summary.");
}

function updateWhatsAppFooterLink() {
  const configuredNumber = STORE_CONFIG.whatsappNumber && !STORE_CONFIG.whatsappNumber.includes("REPLACE_") && STORE_CONFIG.whatsappNumber !== "REPLACE_WITH_BUSINESS_NUMBER";
  const href = configuredNumber ? `https://wa.me/${STORE_CONFIG.whatsappNumber.replace(/\D/g, "")}` : "https://wa.me/REPLACE_WITH_BUSINESS_NUMBER";
  footerWhatsAppLink.href = href;
  footerWhatsAppLink.textContent = configuredNumber ? `WhatsApp: ${STORE_CONFIG.whatsappNumber}` : "Configure WhatsApp number";
}

window.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  updateWhatsAppFooterLink();
});

console.info("CottonKotha storefront ready. Update STORE_CONFIG.whatsappNumber before launch.");
