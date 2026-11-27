import test from 'node:test';
import assert from 'node:assert/strict';
import { addItem, changeQuantity, cartTotal, readCart } from '../js/cart.js';
const products = [{ id: 'anillo', price: 120000 }, { id: 'cadena', price: 40000 }];
test('agrega un producto o incrementa su cantidad', () => { assert.deepEqual(addItem([], 'anillo'), [{ id: 'anillo', quantity: 1 }]); assert.deepEqual(addItem([{ id: 'anillo', quantity: 1 }], 'anillo'), [{ id: 'anillo', quantity: 2 }]); });
test('cambiar cantidad elimina el producto cuando llega a cero', () => { assert.deepEqual(changeQuantity([{ id: 'cadena', quantity: 1 }], 'cadena', -1), []); });
test('calcula el total usando los precios del catálogo', () => { assert.equal(cartTotal([{ id: 'anillo', quantity: 2 }, { id: 'cadena', quantity: 1 }], products), 280000); });
test('ignora datos de carrito inválidos al leer almacenamiento', () => { const storage = { getItem: () => '{mal json' }; assert.deepEqual(readCart(storage), []); });
