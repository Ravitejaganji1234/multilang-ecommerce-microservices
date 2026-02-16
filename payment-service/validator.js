function validateOrderCreatedEvent(event) {
    if (!event.eventId) throw new Error("Missing eventId");
    if (event.eventType !== "ORDER_CREATED") throw new Error("Invalid eventType");
    if (!event.eventVersion) throw new Error("Missing eventVersion");
    if (!event.data) throw new Error("Missing data section");

    const { orderId, userId, productId, quantity } = event.data;

    if (!orderId) throw new Error("Missing orderId");
    if (!userId) throw new Error("Missing userId");
    if (!productId) throw new Error("Missing productId");
    if (!quantity) throw new Error("Missing quantity");

    return true;
}

module.exports = { validateOrderCreatedEvent };
