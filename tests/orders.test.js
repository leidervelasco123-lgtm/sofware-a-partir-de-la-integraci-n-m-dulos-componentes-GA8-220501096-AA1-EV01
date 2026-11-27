import test from 'node:test';
import assert from 'node:assert/strict';
import { createDemoOrder } from '../js/orders.js';

test('crea un pedido con datos del cliente y fecha', () => {
    const date = new Date('2026-11-01T00:00:00.000Z');

    const order = createDemoOrder(
        { name: '  Ana Pérez  ', email: ' ana@correo.com ', address: ' Calle 1 ' },
        [{ id: 'anillo-1', quantity: 1 }],
        120000,
        date
    );

    assert.equal(order.id, `AOROM-${date.getTime()}`);
    assert.equal(order.customer.name, 'Ana Pérez');
    assert.equal(order.customer.email, 'ana@correo.com');
    assert.equal(order.customer.address, 'Calle 1');
    assert.equal(order.total, 120000);
});

test('copia los artículos del carrito al pedido', () => {
    const items = [{ id: 'anillo-1', quantity: 1 }];

    const order = createDemoOrder(
        { name: 'Ana', email: 'ana@correo.com', address: 'Calle 1' },
        items,
        120000
    );

    assert.deepEqual(order.items, items);
    assert.notEqual(order.items, items);
    assert.notEqual(order.items[0], items[0]);
});