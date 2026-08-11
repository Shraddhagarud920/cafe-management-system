package com.cafe.menu.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cafe.menu.entity.Product;
import com.cafe.menu.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {
	
	@Autowired
	private ProductRepository productRepository;
	
	@Override
	public Product addProduct(Product product) {
		return productRepository.save(product);
	}
	
	@Override
	public List<Product> getAllProduct(){
		return productRepository.findAll();
	}
	
	@Override
	public Product getProductById(Long id) {
		 return productRepository.findById(id).orElse(null);	
	}

	
	@Override
	public Product updateProduct(Long id,Product product) {
		Product existingProduct=productRepository.findById(id).orElse(null);
		
		if(existingProduct != null) {
			existingProduct.setName(product.getName());
			existingProduct.setCategory(product.getCategory());
			existingProduct.setPrice(product.getPrice());
			existingProduct.setIsAvailable(product.getIsAvailable());
			
			return productRepository.save(existingProduct);
	    


		}
		return null;
	}
	@Override
	public void deleteProduct(Long id) {
		productRepository.deleteById(id);
	}

}
