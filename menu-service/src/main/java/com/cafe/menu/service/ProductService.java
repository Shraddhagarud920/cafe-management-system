package com.cafe.menu.service;

import java.util.List;

import com.cafe.menu.entity.Product;

public interface ProductService {
	List<Product> getAllProduct();

	Product addProduct(Product product);

	Product getProductById(Long id) ;
	Product updateProduct(Long id ,Product product);
	void deleteProduct(Long id);
}
