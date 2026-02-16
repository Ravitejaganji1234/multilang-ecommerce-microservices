const { v4: uuidv4 } = require("uuid");

function createPaymentCompletedEvent(orderEvent) {
    return {
        eventId: uuidv4(),
        eventType: "PAYMENT_COMPLETED",
        eventVersion: "v1",
        occurredAt: new Date().toISOString(),
        data: {
            orderId: orderEvent.data.orderId,
            userId: orderEvent.data.userId,
            amount: orderEvent.data.quantity * 100, // simulate amount logic
            status: "SUCCESS"
        }
    };
}

async function publishPaymentEvent(channel, exchange, routingKey, event) {
    channel.publish(
        exchange,
        routingKey,
        Buffer.from(JSON.stringify(event)),
        { persistent: true }
    );
}

module.exports = {
    createPaymentCompletedEvent,
    publishPaymentEvent
};
