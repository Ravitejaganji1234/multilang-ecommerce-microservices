package com.ecommerce.orderservice.event;

import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderCreatedEvent {

    private String eventId;
    private String eventType;
    private String eventVersion;
    private LocalDateTime occurredAt;
    private OrderData data;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class OrderData {
        private Long orderId;
        private Long userId;
        private Long productId;
        private Integer quantity;
        private String status;
    }

    public static OrderCreatedEvent fromOrder(
            Long orderId,
            Long userId,
            Long productId,
            Integer quantity,
            String status
    ) {
        return OrderCreatedEvent.builder()
                .eventId(UUID.randomUUID().toString())
                .eventType("ORDER_CREATED")
                .eventVersion("v1")
                .occurredAt(LocalDateTime.now())
                .data(OrderData.builder()
                        .orderId(orderId)
                        .userId(userId)
                        .productId(productId)
                        .quantity(quantity)
                        .status(status)
                        .build())
                .build();
    }
}
