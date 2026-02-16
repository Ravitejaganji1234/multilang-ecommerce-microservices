package com.ecommerce.orderservice.service;

import com.ecommerce.orderservice.config.RabbitMQConfig;
import com.ecommerce.orderservice.event.OrderCreatedEvent;
import com.ecommerce.orderservice.model.Order;
import com.ecommerce.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final RestTemplate restTemplate;
    private final RabbitTemplate rabbitTemplate;

    @Value("${user.service.url}")
    private String userServiceUrl;

    @Value("${product.service.url}")
    private String productServiceUrl;

    public Order createOrder(Long userId, Long productId, Integer quantity) {

        log.info("Creating order for userId={}, productId={}", userId, productId);

        validateUserService();
        validateProductService();

        Order order = Order.builder()
                .userId(userId)
                .productId(productId)
                .quantity(quantity)
                .status("CREATED")
                .createdAt(LocalDateTime.now())
                .build();

        Order savedOrder = orderRepository.save(order);

        log.info("Order saved with id={}", savedOrder.getId());

        publishOrderCreatedEvent(savedOrder);

        return savedOrder;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    private void validateUserService() {
        try {
            restTemplate.getForObject(
                    userServiceUrl + "/health",
                    String.class
            );
        } catch (Exception e) {
            log.error("User Service not reachable", e);
            throw new RuntimeException("User Service not reachable");
        }
    }

    private void validateProductService() {
        try {
            restTemplate.getForObject(
                    productServiceUrl + "/products",
                    String.class
            );
        } catch (Exception e) {
            log.error("Product Service not reachable", e);
            throw new RuntimeException("Product Service not reachable");
        }
    }

    private void publishOrderCreatedEvent(Order order) {

        OrderCreatedEvent event = OrderCreatedEvent.fromOrder(
                order.getId(),
                order.getUserId(),
                order.getProductId(),
                order.getQuantity(),
                order.getStatus()
        );

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.ORDER_EXCHANGE,
                RabbitMQConfig.ORDER_ROUTING_KEY,
                event
        );

        log.info("Published ORDER_CREATED event for orderId={}", order.getId());
    }
}
