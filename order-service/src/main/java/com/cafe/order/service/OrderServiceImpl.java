package com.cafe.order.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cafe.order.repository.OrderRepository;
import com.cafe.order.entity.Order;
import com.cafe.order.client.MenuClient; // Added import
import com.cafe.order.dto.ProductDTO;   

@Service
public class OrderServiceImpl implements OrderService {
	@Autowired
	private OrderRepository orderRepository;
	
	@Autowired
	private MenuClient menuClient;

	@Override
	public Order addOrder(Order order) {
		// 1. Fetch live product data from Menu Service via OpenFeign
		ProductDTO product = menuClient.getProductById(order.getProductId());
		
		if (product != null) {
			// 2. Calculate the total price dynamically (Price * Quantity)
			double calculatedTotalPrice = product.getPrice() * order.getQuantity();
			order.setPrice(calculatedTotalPrice);
		} else {
			throw new RuntimeException("Product not found with ID: " + order.getProductId());
		}
		
		// 3. Set the default status
		order.setStatus("PENDING");
		
		// 4. Save to the database
		return orderRepository.save(order);
	}

	@Override
	public List<Order> getAllOrder() {
		return orderRepository.findAll();
	}

	@Override
	public Order getOrderById(Long id) {
		return orderRepository.findById(id).orElse(null);
	}

	@Override
	public Order updateOrder(Long id, Order incomingOrderDetails) {
	    // 1. Look up the existing row matching that ID inside your MySQL database
	    Order existingOrder = orderRepository.findById(id)
	        .orElseThrow(() -> new RuntimeException("Transaction entry not found with id: " + id));
	    
	    // 2. Map the new operational status state string ("COMPLETED")
	    if (incomingOrderDetails.getStatus() != null) {
	        existingOrder.setStatus(incomingOrderDetails.getStatus().trim().toUpperCase());
	    }
	    
	    // 3. Keep the unit pricing data and quantities locked securely in memory
	    existingOrder.setQuantity(incomingOrderDetails.getQuantity());
	    existingOrder.setPrice(incomingOrderDetails.getPrice());
	    existingOrder.setProductId(incomingOrderDetails.getProductId());
	    
	    // 4. Force Spring Data JPA to execute a transaction update string back to the schema
	    return orderRepository.save(existingOrder);
	}

	@Override
	public void deleteOrder(Long id) {
		orderRepository.deleteById(id);
	}

}
