package com.cafe.order.client;

import com.cafe.order.dto.ProductDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

// Connects directly to the Menu Service endpoints running on Port 8085
@FeignClient(name = "menu-service", url = "http://localhost:8085/api/menu")

public interface MenuClient {

    // Maps to the GET /products/{id} endpoint in your Menu Service
    @GetMapping("/{id}")
    ProductDTO getProductById(@PathVariable("id") Long id);
}

