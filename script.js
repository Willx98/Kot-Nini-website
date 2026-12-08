const WHATSAPP_NUMBER = "23057029601";
const EXTRA_PRICE = 75;

const AVAILABLE_EXTRAS = [
  "Extra Fromage",
  "Crevettes",
  "Poulet Fumé",
  "Marlin Fumé",
  "Calamar",
  "Ourite",
  "Bœuf",
  "Ananas",
  "Champignons",
  "Olives"
];

const MENU_DATA = [
  { id: "sf-1", category: "seafood", name: "Spécial Fruits de Mer", badge: "Signature • Large", tomate: 525, alfredo: 550, desc: "Pizza large : assortiment généreux de fruits de mer frais, fromage fondant et herbes." },
  { id: "sf-2", category: "seafood", name: "Supreme", badge: "Best-seller • Large", tomate: 550, alfredo: 575, desc: "Pizza large : la plus garnie de la carte, fruits de mer sélectionnés et garniture royale." },
  { id: "sf-3", category: "seafood", name: "Calamar", badge: "Large", tomate: 425, alfredo: 450, desc: "Pizza large : anneaux de calamar tendres relevés à la mauricienne sur pâte croustillante." },
  { id: "sf-4", category: "seafood", name: "Crevette", badge: "Large", tomate: 425, alfredo: 450, desc: "Pizza large : crevettes sautées, ail doux, fromage gratiné et base au choix." },
  { id: "sf-5", category: "seafood", name: "Marlin Fumé", badge: "Local • Large", tomate: 475, alfredo: 500, desc: "Pizza large : fines tranches de marlin fumé de l'île Maurice, fromage fondant." },
  { id: "sf-6", category: "seafood", name: "Ourite", badge: "Local • Large", tomate: 425, alfredo: 450, desc: "Pizza large : ourite tendre cuisinée façon locale sur pâte maison dorée." },

  { id: "nv-1", category: "meat", name: "Agneau", badge: "Large", tomate: 475, alfredo: 500, desc: "Pizza large : émincé d'agneau savoureux et épices douces." },
  { id: "nv-2", category: "meat", name: "Spécial Boucané Poulet Fumé & Crevette ou Bœuf", badge: "Spécialité • Large", tomate: 525, alfredo: 550, desc: "Pizza large : alliance gourmande boucané, poulet fumé et crevettes (ou bœuf)." },
  { id: "nv-3", category: "meat", name: "Boucané Poulet Fumé", badge: "Large", tomate: 450, alfredo: 500, desc: "Pizza large : saveurs fumées authentiques, boucané et poulet fumé." },
  { id: "nv-4", category: "meat", name: "BBQ Barbecue Poulet", badge: "Large", tomate: 425, alfredo: 450, desc: "Pizza large : poulet tendre nappé de sauce barbecue parfumée." },
  { id: "nv-5", category: "meat", name: "BBQ Barbecue Bœuf", badge: "Large", tomate: 500, alfredo: 525, desc: "Pizza large : bœuf mariné et sauce barbecue caramélisée au four." },
  { id: "nv-6", category: "meat", name: "Hawaïenne", badge: "Large", tomate: 400, alfredo: 425, desc: "Pizza large : jambon de poulet, morceaux d'ananas sucrés et fromage." },
  { id: "nv-7", category: "meat", name: "Jambon Poulet", badge: "Large", tomate: 450, alfredo: 475, desc: "Pizza large : classique généreux au jambon de poulet et mozzarella." },
  { id: "nv-8", category: "meat", name: "Mayo Poulet", badge: "Large", tomate: 450, alfredo: 475, desc: "Pizza large : poulet effiloché crémeux relevé d'une touche de mayonnaise." },
  { id: "nv-9", category: "meat", name: "Mayo Poulet Ananas", badge: "Large", tomate: 475, alfredo: 500, desc: "Pizza large : douceur sucrée-salée, poulet mayo et ananas frais." },
  { id: "nv-10", category: "meat", name: "Mayo Bœuf", badge: "Large", tomate: 450, alfredo: 500, desc: "Pizza large : bœuf assaisonné, fromage fondant et filet de mayonnaise." },
  { id: "nv-11", category: "meat", name: "Saucisse Kreole Poulet Fumé", badge: "Prix doux • Large", tomate: 375, alfredo: 400, desc: "Pizza large : saucisse créole parfumée et poulet fumé sur pâte fine." },
  { id: "nv-12", category: "meat", name: "Tandoori Poulet", badge: "Large", tomate: 450, alfredo: 475, desc: "Pizza large : poulet mariné aux épices tandoori, légèrement relevé." },

  { id: "vg-1", category: "veggie", name: "Margherita", badge: "Large", tomate: 425, alfredo: 450, desc: "Pizza large : l'essentielle, sauce au choix, fromage généreux et basilic." },
  { id: "vg-2", category: "veggie", name: "Veggie", badge: "Large", tomate: 450, alfredo: 475, desc: "Pizza large : mélange croquant de légumes frais de saison et fromage." },

  { id: "pp-1", category: "pain-pizza", name: "Pain Pizza Poulet", badge: "Fait maison", tomate: 150, alfredo: 150, desc: "Fromage fondant, légumes frais et poulet cuit au four sur pain pizza." },
  { id: "pp-2", category: "pain-pizza", name: "Pain Pizza Bœuf", badge: "Fait maison", tomate: 150, alfredo: 150, desc: "Fromage fondant, légumes frais et bœuf cuit au four sur pain pizza." },
  { id: "pp-3", category: "pain-pizza", name: "Pain Pizza Agneau", badge: "Fait maison", tomate: 175, alfredo: 175, desc: "Fromage fondant, légumes frais et agneau cuit au four sur pain pizza." },
  { id: "pp-4", category: "pain-pizza", name: "Pain Pizza Fruits de Mer", badge: "Fait maison", tomate: 175, alfredo: 175, desc: "Fromage fondant, légumes frais et fruits de mer cuits au four sur pain pizza." }
];

const CATEGORY_META = {
  seafood: { title: "Spécial Kot Nini — Fruits de Mer", note: "Pizzas larges • Produits de la mer" },
  meat: { title: "Non-Végétarien", note: "Pizzas larges • Viandes & spécialités fumées" },
  veggie: { title: "Végétarien", note: "Pizzas larges • 100% végétarien" },
  "pain-pizza": { title: "Pain Pizzas", note: "Frais & fait maison • Cuisson au four" }
};

let currentSauce = "tomate";
let currentFilter = "all";
let cart = [];

let activePizza = null;
let modalSauce = "tomate";
let modalExtras = [];

function renderMenu() {
  const container = document.getElementById("menu-container");
  container.innerHTML = "";

  const categoriesToShow = currentFilter === "all"
    ? ["seafood", "meat", "veggie", "pain-pizza"]
    : [currentFilter];

  categoriesToShow.forEach(catKey => {
    const items = MENU_DATA.filter(item => item.category === catKey);
    if (!items.length) return;

    const section = document.createElement("section");
    section.className = "menu-category";

    const altLabel = currentSauce === "tomate" ? "Alfredo" : "Tomate";
    const isPainPizza = catKey === "pain-pizza";

    section.innerHTML = `
      <div class="cat-header">
        <h3>${CATEGORY_META[catKey].title}</h3>
        <span class="cat-note">${CATEGORY_META[catKey].note}</span>
      </div>
      <div class="pizza-list">
        ${items.map(pizza => {
          const price = pizza[currentSauce];
          const otherPrice = currentSauce === "tomate" ? pizza.alfredo : pizza.tomate;
          const secondaryPriceLabel = isPainPizza
            ? "Pain pizza maison"
            : `${altLabel} Rs${otherPrice}`;

          return `
            <article class="pizza-row">
              <img class="pizza-thumb" src="images/${pizza.id}.jpg" alt="${pizza.name}" loading="lazy" onerror="this.remove();" />
              <div class="pizza-body">
                <div class="pizza-main">
                  <div class="pizza-title-line">
                    <span class="pizza-name">${pizza.name}</span>${pizza.badge ? `<span class="pizza-tag">${pizza.badge}</span>` : ""}
                  </div>
                  <p class="pizza-desc">${pizza.desc}</p>
                </div>
                <div class="pizza-side">
                  <div class="price-block">
                    <span class="active-price">Rs ${price}</span>
                    <span class="alt-price">${secondaryPriceLabel}</span>
                  </div>
                  <div class="row-actions">
                    <button class="extras-btn" onclick="openCustomModal('${pizza.id}')">+ Suppl.</button>
                    <button class="add-btn" onclick="quickAdd('${pizza.id}')">Ajouter</button>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    container.appendChild(section);
  });
}

function setGlobalSauce(sauce) {
  currentSauce = sauce;
  document.getElementById("btn-tomate").classList.toggle("active", sauce === "tomate");
  document.getElementById("btn-alfredo").classList.toggle("active", sauce === "alfredo");
  renderMenu();
}

document.getElementById("category-tabs").addEventListener("click", (e) => {
  if (!e.target.classList.contains("tab-btn")) return;
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  currentFilter = e.target.dataset.filter;
  renderMenu();
});

function quickAdd(pizzaId) {
  const pizza = MENU_DATA.find(p => p.id === pizzaId);
  if (!pizza) return;
  addToCart(pizza, currentSauce, []);
}

function openCustomModal(pizzaId) {
  activePizza = MENU_DATA.find(p => p.id === pizzaId);
  if (!activePizza) return;

  modalSauce = currentSauce;
  modalExtras = [];

  document.getElementById("modal-pizza-name").textContent = activePizza.name;
  document.getElementById("modal-pizza-base-price").textContent = activePizza.desc;
  document.getElementById("chip-tomate-price").textContent = `Rs ${activePizza.tomate}`;
  document.getElementById("chip-alfredo-price").textContent = `Rs ${activePizza.alfredo}`;

  selectModalSauce(modalSauce);

  const extrasContainer = document.getElementById("extras-list");
  extrasContainer.innerHTML = AVAILABLE_EXTRAS.map(ext => `
    <label class="extra-check">
      <input type="checkbox" value="${ext}" onchange="toggleExtra('${ext}', this.checked)" />
      <span>${ext}</span>
    </label>
  `).join("");

  updateModalButton();
  document.getElementById("overlay").classList.add("open");
  document.getElementById("custom-modal").classList.add("open");
}

function selectModalSauce(sauce) {
  modalSauce = sauce;
  document.getElementById("chip-tomate").classList.toggle("selected", sauce === "tomate");
  document.getElementById("chip-alfredo").classList.toggle("selected", sauce === "alfredo");
  updateModalButton();
}

function toggleExtra(extraName, checked) {
  if (checked) {
    if (!modalExtras.includes(extraName)) modalExtras.push(extraName);
  } else {
    modalExtras = modalExtras.filter(e => e !== extraName);
  }
  updateModalButton();
}

function updateModalButton() {
  if (!activePizza) return;
  const unitPrice = activePizza[modalSauce] + (modalExtras.length * EXTRA_PRICE);
  document.getElementById("confirm-custom-btn").textContent = `Ajouter — Rs ${unitPrice}`;
}

function confirmCustomAdd() {
  if (!activePizza) return;
  addToCart(activePizza, modalSauce, [...modalExtras]);
  closeCustomModal();
}

function closeCustomModal() {
  document.getElementById("custom-modal").classList.remove("open");
  if (!document.getElementById("cart-drawer").classList.contains("open")) {
    document.getElementById("overlay").classList.remove("open");
  }
}

function addToCart(pizza, sauce, extras) {
  const sortedExtras = [...extras].sort();
  const isPainPizza = pizza.category === "pain-pizza";
  const optionLabel = isPainPizza ? "Pain Pizza" : (sauce === "tomate" ? "Sauce Tomate" : "Sauce Alfredo");
  const key = `${pizza.id}_${optionLabel}_${sortedExtras.join(",")}`;
  const unitPrice = pizza[sauce] + (sortedExtras.length * EXTRA_PRICE);

  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      name: pizza.name,
      sauce: optionLabel,
      extras: sortedExtras,
      unitPrice,
      qty: 1
    });
  }

  updateCartUI();
  showToast(`Ajouté : ${pizza.name}`);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

  document.getElementById("nav-count").textContent = totalItems;
  document.getElementById("cart-total").textContent = `Rs ${totalAmount}`;

  const floatBtn = document.getElementById("floating-cart");
  if (totalItems > 0) {
    floatBtn.classList.add("visible");
    document.getElementById("float-summary").textContent = `Panier (${totalItems}) • Rs ${totalAmount}`;
  } else {
    floatBtn.classList.remove("visible");
  }

  const container = document.getElementById("cart-items-container");
  const form = document.getElementById("checkout-form");

  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty">Votre panier est vide. Sélectionnez une pizza ou un pain pizza sur la carte pour commencer.</div>`;
    form.style.display = "none";
    return;
  }

  form.style.display = "flex";
  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <div class="cart-item-meta">${item.sauce}${item.extras.length ? " • + " + item.extras.join(", ") : ""}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
          <span style="font-weight:700; font-size:0.88rem;">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
      <div style="font-weight:700; color:var(--red); white-space:nowrap;">
        Rs ${item.unitPrice * item.qty}
      </div>
    </div>
  `).join("");
}

function openDrawer() {
  document.getElementById("overlay").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
}

function closeDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
}

function closeAllModals() {
  closeCustomModal();
  closeDrawer();
}

function toggleAddressField() {
  const type = document.getElementById("order-type").value;
  document.getElementById("address-field").style.display = type.includes("Livraison") ? "block" : "none";
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert("Ajoutez d'abord au moins un article à votre commande.");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const orderType = document.getElementById("order-type").value;
  const address = document.getElementById("cust-address").value.trim();
  const payMethod = document.getElementById("pay-method").value;
  const note = document.getElementById("cust-note").value.trim();

  if (!name) {
    alert("Merci d'indiquer votre nom.");
    document.getElementById("cust-name").focus();
    return;
  }

  if (orderType.includes("Livraison") && !address) {
    alert("Merci d'indiquer votre quartier ou adresse pour la livraison.");
    document.getElementById("cust-address").focus();
    return;
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

  let lines = [
    "Bonjour Kot Nini ! Je souhaite passer une commande :",
    "",
    `*Client :* ${name}`,
    `*Mode :* ${orderType}`
  ];

  if (orderType.includes("Livraison")) {
    lines.push(`*Adresse :* ${address}`);
  }

  lines.push(`*Paiement :* ${payMethod}`);
  lines.push("");
  lines.push("*Détail :*");

  cart.forEach(item => {
    const extrasText = item.extras.length ? ` (+ ${item.extras.join(", ")})` : "";
    lines.push(`• ${item.qty}x ${item.name} [${item.sauce}]${extrasText} — Rs ${item.unitPrice * item.qty}`);
  });

  lines.push("");
  lines.push(`*Total estimé : Rs ${totalAmount}*`);

  if (orderType.includes("Livraison")) {
    lines.push("_(Merci de confirmer les frais de livraison)_");
  }

  if (note) {
    lines.push(`*Note :* ${note}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
}

let toastTimer;
function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

renderMenu();
updateCartUI();
yId("floating-cart");
  if (totalItems > 0) {
    floatBtn.classList.add("visible");
    document.getElementById("float-summary").textContent = `Panier (${totalItems}) • Rs ${totalAmount}`;
  } else {
    floatBtn.classList.remove("visible");
  }

  const container = document.getElementById("cart-items-container");
  const form = document.getElementById("checkout-form");

  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty">Votre panier est vide. Sélectionnez une pizza sur la carte pour commencer.</div>`;
    form.style.display = "none";
    return;
  }

  form.style.display = "flex";
  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <div class="cart-item-meta">${item.sauce}${item.extras.length ? " • + " + item.extras.join(", ") : ""}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
          <span style="font-weight:700; font-size:0.88rem;">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
      <div style="font-weight:700; color:var(--red); white-space:nowrap;">
        Rs ${item.unitPrice * item.qty}
      </div>
    </div>
  `).join("");
}

function openDrawer() {
  document.getElementById("overlay").classList.add("open");
  document.getElementById("cart-drawer").classList.add("open");
}

function closeDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
}

function closeAllModals() {
  closeCustomModal();
  closeDrawer();
}

function toggleAddressField() {
  const type = document.getElementById("order-type").value;
  document.getElementById("address-field").style.display = type.includes("Livraison") ? "block" : "none";
}

function sendToWhatsApp() {
  if (cart.length === 0) {
    alert("Ajoutez d'abord au moins une pizza à votre commande.");
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const orderType = document.getElementById("order-type").value;
  const address = document.getElementById("cust-address").value.trim();
  const payMethod = document.getElementById("pay-method").value;
  const note = document.getElementById("cust-note").value.trim();

  if (!name) {
    alert("Merci d'indiquer votre nom.");
    document.getElementById("cust-name").focus();
    return;
  }

  if (orderType.includes("Livraison") && !address) {
    alert("Merci d'indiquer votre quartier ou adresse pour la livraison.");
    document.getElementById("cust-address").focus();
    return;
  }

  const totalAmount = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

  let lines = [
    "Bonjour Kot Nini ! Je souhaite passer une commande :",
    "",
    `*Client :* ${name}`,
    `*Mode :* ${orderType}`
  ];

  if (orderType.includes("Livraison")) {
    lines.push(`*Adresse :* ${address}`);
  }

  lines.push(`*Paiement :* ${payMethod}`);
  lines.push("");
  lines.push("*Détail :*");

  cart.forEach(item => {
    const extrasText = item.extras.length ? ` (+ ${item.extras.join(", ")})` : "";
    lines.push(`• ${item.qty}x ${item.name} [${item.sauce}]${extrasText} — Rs ${item.unitPrice * item.qty}`);
  });

  lines.push("");
  lines.push(`*Total estimé : Rs ${totalAmount}*`);

  if (orderType.includes("Livraison")) {
    lines.push("_(Merci de confirmer les frais de livraison)_");
  }

  if (note) {
    lines.push(`*Note :* ${note}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener");
}

let toastTimer;
function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

renderMenu();
updateCartUI();
