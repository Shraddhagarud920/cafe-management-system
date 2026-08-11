package com.cafe.menu.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod; // ADDED THIS IMPORT
import org.springframework.web.bind.annotation.RestController;

import com.cafe.menu.entity.Product;
import com.cafe.menu.service.ProductService;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "http://localhost:3000", allowedHeaders = "*", methods = { RequestMethod.GET, RequestMethod.POST ,RequestMethod.PUT,RequestMethod.DELETE})
public class ProductController {
	
	@Autowired
	private ProductService productService;

	@PostMapping("/add")
	public String add(@RequestBody Product product) {
		System.out.println("Name: " + product.getName());
	    System.out.println("Category: " + product.getCategory());
	    System.out.println("Price: " + product.getPrice());
	    System.out.println("Available: " + product.getIsAvailable());



		productService.addProduct(product);
		return "New Product Added Successfully";
	}

	@GetMapping("/items")
	public List<Product> List() {
		return productService.getAllProduct();
	}
	
	@GetMapping("/{id}")
	public Product getProductById(@PathVariable Long id) {
		return productService.getProductById(id);
	}
	
	@PutMapping("/update/{id}")
	public Product updateProduct(@PathVariable Long id,@RequestBody Product product) {
		return productService.updateProduct(id,product);
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteProduct(@PathVariable Long id) {
		 productService.deleteProduct(id);
		 return "Product deleted successfully with id: " + id;
			 
		 }
	}


