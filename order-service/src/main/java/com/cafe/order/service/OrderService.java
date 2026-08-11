package com.cafe.order.service;

import java.util.List;

import com.cafe.order.entity.Order;

public interface OrderService {
	List<Order> getAllOrder();
	Order addOrder(Order order);
	Order getOrderById(Long id);
	Order updateOrder(Long id,Order order);
	void deleteOrder(Long id);
	

}
