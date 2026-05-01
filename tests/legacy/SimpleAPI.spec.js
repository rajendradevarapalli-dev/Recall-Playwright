import { test, expect } from '@playwright/test';

test('Webhook idempotency - should not create duplicate orders', async ({ request }) => {

    const webhookPayload = {
        payment_id: "pay_12345",
        amount: 2999,
        status: "success"
    };

    // Send SAME webhook twice (simulate retry)
    const [res1, res2] = await Promise.all([
        request.post('/api/webhook/payment', { data: webhookPayload }),
        request.post('/api/webhook/payment', { data: webhookPayload })
    ]);

    console.log("Response1:", res1.status());
    console.log("Response2:", res2.status());

    // Validate responses (both may return 200, that's OK)
    expect(res1.status()).toBe(200);
    expect(res2.status()).toBe(200);

    // 🔍 Now verify DB or API
    const orderResponse = await request.get(`/api/orders?payment_id=pay_12345`);
    const orders = await orderResponse.json();

    console.log("Orders:", orders);

    // ✅ Only ONE order should exist
    expect(orders.length).toBe(1);
});