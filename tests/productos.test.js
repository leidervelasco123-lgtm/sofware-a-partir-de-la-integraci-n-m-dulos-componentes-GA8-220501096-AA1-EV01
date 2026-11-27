import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, formatPrice } from '../js/products.js';

test('todos los productos tienen datos completos', () => {
    assert.ok(PRODUCTS.length > 0);

    for (const product of PRODUCTS) {
        assert.ok(product.id);
        assert.ok(product.name);
        assert.ok(product.image);
        assert.ok(product.alt);
        assert.ok(product.price > 0);
    }
});

test('los identificadores de los productos no se repiten', () => {
    const ids = PRODUCTS.map(product => product.id);
    assert.equal(new Set(ids).size, ids.length);
});

test('formatea los precios como texto', () => {
    assert.equal(typeof formatPrice(120000), 'string');
    assert.match(formatPrice(120000), /120\.000/);
});