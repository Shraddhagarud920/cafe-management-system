package com.cafe.order.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody; 
import com.cafe.order.entity.Order;
import com.cafe.order.service.OrderService;

@RestController
@RequestMapping("/api/order")
@CrossOrigin(origins = "http://localhost:3000" , allowedHeaders = "*", methods = { RequestMethod.GET, RequestMethod.POST ,RequestMethod.PUT,RequestMethod.DELETE}) 
public class OrderController {
	@Autowired
	private OrderService orderService;
	
	@PostMapping("/add")
	public String addOrder(@RequestBody Order order) {
		System.out.println("Product Id:" + order.getProductId());
		System.out.println("Quantity:" + order.getQuantity());
		
		try {
			orderService.addOrder(order);
			return "New order placed successfully";
		} catch (Exception e) {
			System.out.println("!!! FEIGN ERROR DETECTED !!! -> " + e.getMessage());
			e.printStackTrace();
			return "Error: " + e.getMessage();
		}
	}

	
	@GetMapping("/list")
	public List<Order> grtAllOrders(){
		return orderService.getAllOrder();
	}
	@GetMapping("/{id}")
	public Order getOrderById(@PathVariable Long id) {
		return orderService.getOrderById(id);
	}

	@PutMapping("/update/{id}")
	public Order updateOrder(@PathVariable Long id, @RequestBody Order order) {
		return orderService.updateOrder(id, order);
	}

	@DeleteMapping("/delete/{id}")
	public String deleteOrder(@PathVariable Long id) {
		orderService.deleteOrder(id);
		return "Order deleted successfully with id: " + id;
	}

	

}
