require("dotenv").config();
const amqp = require("amqplib");
const { validateOrderCreatedEvent } = require("./validator");
const {
    createPaymentCompletedEvent,
    publishPaymentEvent
} = require("./publisher");

async function start() {
    try {
        const connection = await amqp.connect(process.env.RABBITMQ_URL);
        const channel = await connection.createChannel();

        await channel.assertQueue(process.env.ORDER_QUEUE, { durable: true });
        await channel.assertExchange(process.env.PAYMENT_EXCHANGE, "direct", { durable: true });

        console.log("Payment Service waiting for messages...");

        channel.consume(process.env.ORDER_QUEUE, async (msg) => {
            if (!msg) return;

            try {
                const content = msg.content.toString();
                const event = JSON.parse(content);

                console.log("Received event:", event);

                validateOrderCreatedEvent(event);

                // Simulate payment processing
                console.log("Processing payment...");
                await new Promise(resolve => setTimeout(resolve, 2000));

                const paymentEvent = createPaymentCompletedEvent(event);

                await publishPaymentEvent(
                    channel,
                    process.env.PAYMENT_EXCHANGE,
                    process.env.PAYMENT_ROUTING_KEY,
                    paymentEvent
                );

                console.log("Payment completed for order:", event.data.orderId);

                channel.ack(msg);

            } catch (error) {
                console.error("Error processing message:", error.message);

                // Reject without requeue (avoid infinite poison loop)
                channel.nack(msg, false, false);
            }

        }, { noAck: false });

    } catch (error) {
        console.error("RabbitMQ connection failed:", error);
    }
}

start();
