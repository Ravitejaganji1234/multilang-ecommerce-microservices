package com.ecommerce.orderservice.listener;

import com.ecommerce.orderservice.event.PaymentCompletedEvent;
import com.ecommerce.orderservice.model.Order;
import com.ecommerce.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Component
@RequiredArgsConstructor
@Slf4j
public class PaymentEventListener {

    private final OrderRepository orderRepository;

    @RabbitListener(queues = "payment.queue")
    @Transactional
    public void handlePaymentCompleted(PaymentCompletedEvent event) {

        Long orderId = event.getData().getOrderId();

        log.info("Received PAYMENT_COMPLETED for orderId={}", orderId);

        Optional<Order> optionalOrder = orderRepository.findById(orderId);

        if (optionalOrder.isEmpty()) {
            log.error("Order not found for id={}", orderId);
            return;
        }

        Order order = optionalOrder.get();

        // 🔥 Idempotency check
        if ("PAID".equalsIgnoreCase(order.getStatus())) {
            log.warn("Order {} already PAID. Ignoring duplicate event.", orderId);
            return;
        }

        // 🔥 Validate event status
        if (!"SUCCESS".equalsIgnoreCase(event.getData().getStatus())) {
            log.warn("Payment not successful for order {}. Ignoring.", orderId);
            return;
        }

        order.setStatus("PAID");
        orderRepository.save(order);

        log.info("Order {} successfully marked as PAID", orderId);
    }
}
