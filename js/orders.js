export function createDemoOrder(customer, items, total, date = new Date()) {
    return {
        id: `AOROM-${date.getTime()}`,
        createdAt: date.toISOString(),
        customer: {
            name: customer.name.trim(),
            email: customer.email.trim(),
            address: customer.address.trim()
        },
        items: items.map(item => ({ ...item })),
        total
    };
}