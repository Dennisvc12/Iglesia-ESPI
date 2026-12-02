const PRODUCTS={espi:{name:"Polo ESPI (turquesa)",price:35},salvavidas:{name:"Polo Salvavidas (rojo)",price:28}};
const WHATSAPP_NUMBER="51936086264";
const cart={};
const countEl=document.getElementById("cartCount"),itemsEl=document.getElementById("cartItems"),totalEl=document.getElementById("cartTotal"),checkout=document.getElementById("checkout");
const money=n=>"S/ "+n.toFixed(2);
function renderCart(){
 const entries=Object.entries(cart),count=entries.reduce((s,[,q])=>s+q,0),total=entries.reduce((s,[key,q])=>s+PRODUCTS[key.split("|")[0]].price*q,0);
 countEl.textContent=count;totalEl.textContent=money(total);checkout.disabled=!count;
 if(!entries.length){itemsEl.innerHTML='<div class="empty-cart"><span>🛍️</span><p>Tu carrito está vacío.</p><small>Agrega un polo para comenzar tu pedido.</small></div>';return;}
 itemsEl.innerHTML=entries.map(([key,q])=>{const [id,size]=key.split("|"),p=PRODUCTS[id];return `<div class="cart-item"><div><h3>${p.name}</h3><small>Talla: ${size} · ${money(p.price)} c/u</small><div class="item-controls"><button class="qty-btn" data-act="minus" data-id="${key}">−</button><b>${q}</b><button class="qty-btn" data-act="plus" data-id="${key}">+</button><button class="remove-btn" data-act="remove" data-id="${key}">Eliminar</button></div></div><span class="item-price">${money(p.price*q)}</span></div>`}).join("");
}
function openCart(){document.body.classList.add("cart-open");document.getElementById("cartPanel").setAttribute("aria-hidden","false")}
function closeCart(){document.body.classList.remove("cart-open");document.getElementById("cartPanel").setAttribute("aria-hidden","true")}
document.querySelectorAll(".add-button").forEach(b=>b.addEventListener("click",()=>{const key=`${b.dataset.id}|${document.getElementById(b.dataset.size).value}`;cart[key]=(cart[key]||0)+1;renderCart();openCart()}));
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
itemsEl.addEventListener("click",e=>{const b=e.target.closest("button[data-act]");if(!b)return;const {act,id}=b.dataset;if(act==="plus")cart[id]++;if(act==="minus"){cart[id]--;if(cart[id]<=0)delete cart[id]}if(act==="remove")delete cart[id];renderCart()});
checkout.addEventListener("click",()=>{const entries=Object.entries(cart);if(!entries.length)return;const total=entries.reduce((s,[key,q])=>s+PRODUCTS[key.split("|")[0]].price*q,0);const lines=entries.map(([key,q])=>{const [id,size]=key.split("|"),p=PRODUCTS[id];return `• ${p.name} - Talla ${size} x ${q} = ${money(p.price*q)}`});const msg=["¡Hola, Iglesia ESPI! Quiero realizar este pedido:","",...lines,"",`TOTAL: ${money(total)}`,"","Por favor, indíquenme cómo coordinar el pago y la entrega. ¡Gracias!"].join("\n");window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer")});
renderCart();
