const PRODUCTS = {
  espi: { id: "espi", name: "Polo ESPI (turquesa)", price: 35 },
  salvavidas: { id: "salvavidas", name: "Polo Salvavidas (rojo)", price: 28 }
};
const WHATSAPP_NUMBER = "51936086264";
const cart = {};

const cartPanel = document.getElementById("cartPanel");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkout");

function money(value) {
  return "S/ " + value.toFixed(2);
}
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  openCart();
}
function changeQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function removeItem(id) {
  delete cart[id];
  renderCart();
}
function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => sum + PRODUCTS[id].price * qty, 0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  checkoutButton.disabled = count === 0;

  if (!entries.length) {
    cartItems.innerHTML = '<div class="empty-cart"><span>🛍️</span><p>Tu carrito está vacío.</p><small>Agrega un polo para comenzar tu pedido.</small></div>';
    return;
  }

  cartItems.innerHTML = entries.map(([id, qty]) => {
    const product = PRODUCTS[id];
    return `<div class="cart-item">
      <div>
        <h3>${product.name}</h3>
        <small>${money(product.price)} c/u</small>
        <div class="item-controls">
          <button class="qty-btn" data-action="minus" data-id="${id}" aria-label="Quitar uno">−</button>
          <strong>${qty}</strong>
          <button class="qty-btn" data-action="plus" data-id="${id}" aria-label="Agregar uno">+</button>
          <button class="remove-btn" data-action="remove" data-id="${id}">Eliminar</button>
        </div>
      </div>
      <span class="item-price">${money(product.price * qty)}</span>
    </div>`;
  }).join("");
}
function openCart() {
  document.body.classList.add("cart-open");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  document.body.classList.remove("cart-open");
  cartPanel.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => addToCart(button.dataset.id));
});
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "plus") changeQuantity(id, 1);
  if (action === "minus") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

checkoutButton.addEventListener("click", () => {
  const entries = Object.entries(cart);
  if (!entries.length) return;
  const total = entries.reduce((sum, [id, qty]) => sum + PRODUCTS[id].price * qty, 0);
  const lines = entries.map(([id, qty]) =>
    `• ${PRODUCTS[id].name} x ${qty} = ${money(PRODUCTS[id].price * qty)}`
  );
  const message = [
    "¡Hola, Iglesia ESPI! Quiero realizar este pedido:",
    "",
    ...lines,
    "",
    `TOTAL: ${money(total)}`,
    "",
    "Por favor, indíquenme cómo coordinar el pago y la entrega. ¡Gracias!"
  ].join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

renderCart();
