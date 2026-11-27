import { PRODUCTS, formatPrice } from './products.js';
import { readCart, saveCart, addItem, changeQuantity, cartTotal } from './cart.js';
import { createDemoOrder } from './orders.js';
const grid = document.querySelector('#product-grid'), cartBox = document.querySelector('#cart-items'), count = document.querySelector('#cart-count'), total = document.querySelector('#cart-total'), form = document.querySelector('#checkout-form'), submit = document.querySelector('#checkout-button'), search = document.querySelector('#search');
let cart = readCart();
function renderProducts(query = '') {
    const matches = PRODUCTS.filter(p => p.name.toLocaleLowerCase('es').includes(query.trim().toLocaleLowerCase('es')));
    grid.innerHTML = matches.length ? matches.map(p => `<article class="product-card"><img class="product-image" src="imagenes/${encodeURIComponent(p.image).replaceAll('%2F', '/')}" alt="${p.alt}" loading="lazy"><div class="product-info"><h3>${p.name}</h3><div class="product-bottom"><span class="price">${formatPrice(p.price)}</span><button class="add-button" data-add="${p.id}" type="button">Agregar</button></div></div></article>`).join('') : '<p>No encontramos productos con esa búsqueda.</p>';
}
function renderCart() {
    cart = cart.filter(row => PRODUCTS.some(p => p.id === row.id)); saveCart(cart);
    count.textContent = cart.reduce((n, row) => n + row.quantity, 0); submit.disabled = cart.length === 0;
    cartBox.innerHTML = cart.length ? cart.map(row => { const p = PRODUCTS.find(item => item.id === row.id); return `<article class="cart-row"><div><h3>${p.name}</h3><p>${formatPrice(p.price)} cada uno</p></div><div class="quantity" aria-label="Cantidad de ${p.name}"><button type="button" data-change="-1" data-id="${p.id}" aria-label="Quitar uno">−</button><span>${row.quantity}</span><button type="button" data-change="1" data-id="${p.id}" aria-label="Agregar uno">+</button></div><button class="remove-button" type="button" data-remove="${p.id}">Quitar</button></article>` }).join('') : '<p class="empty-cart">Tu carrito está vacío. Agrega una pieza de la colección.</p>';
    total.textContent = formatPrice(cartTotal(cart, PRODUCTS));
}
grid.addEventListener('click', event => { const button = event.target.closest('[data-add]'); if (!button) return; cart = addItem(cart, button.dataset.add); renderCart(); button.textContent = 'Agregado'; setTimeout(() => button.textContent = 'Agregar', 900) });
cartBox.addEventListener('click', event => { const change = event.target.closest('[data-change]'), remove = event.target.closest('[data-remove]'); if (change) cart = changeQuantity(cart, change.dataset.id, Number(change.dataset.change)); if (remove) cart = cart.filter(row => row.id !== remove.dataset.remove); renderCart() });
search.addEventListener('input', () => renderProducts(search.value));
form.addEventListener('submit', event => {
    event.preventDefault(); if (!cart.length || !form.reportValidity()) return; const data = new FormData(form); const order = {
        const order = createDemoOrder(
            {
                name: String(data.get('name')).trim(),
                email: String(data.get('email')).trim(),
                address: String(data.get('address')).trim()
            },
            cart,
            cartTotal(cart, PRODUCTS)
        );
    }`, createdAt: new Date().toISOString(), customer: { name: String(data.get('name')).trim(), email: String(data.get('email')).trim(), address: String(data.get('address')).trim() }, items: cart.map(row => ({ ...row })), total: cartTotal(cart, PRODUCTS) }; try { const saved = JSON.parse(localStorage.getItem('aorom-orders-v1') || '[]'); localStorage.setItem('aorom-orders-v1', JSON.stringify([...saved, order])); cart = []; saveCart(cart); renderCart(); form.reset(); document.querySelector('#order-message').textContent = `Pedido de prueba ${ order.id } registrado en este navegador.No se realizó ningún cobro.` } catch { document.querySelector('#order-message').textContent = 'No se pudo guardar el pedido en este navegador.' } });
renderProducts(); renderCart();
