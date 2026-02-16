package com.ecommerce.orderservice.event;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentCompletedEvent {

    private String eventId;
    private String eventType;
    private String eventVersion;
    private String occurredAt;
    private PaymentData data;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PaymentData {
        private Long orderId;
        private Long userId;
        private Integer amount;
        private String status;
    }
}
