package com.cafe.menu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cafe.menu.entity.Product;
@Repository 
public interface ProductRepository extends JpaRepository<Product,Long> {

}
