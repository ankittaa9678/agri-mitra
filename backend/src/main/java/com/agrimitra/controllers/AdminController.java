package com.agrimitra.controllers;

import com.agrimitra.entities.Bid;
import com.agrimitra.entities.Order;
import com.agrimitra.entities.Product;
import com.agrimitra.services.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/products/pending")
    public ResponseEntity<List<Product>> getPendingProducts() {
        return ResponseEntity.ok(adminService.getPendingProducts());
    }

    @GetMapping("/products/approved")
    public ResponseEntity<List<Product>> getApprovedProducts() {
        return ResponseEntity.ok(adminService.getApprovedProducts());
    }

    @PostMapping("/products/{id}/approve")
    public ResponseEntity<Product> approveProduct(@PathVariable("id") Long id) {
        return ResponseEntity.ok(adminService.approveProduct(id));
    }

    @PostMapping("/products/{id}/reject")
    public ResponseEntity<Product> rejectProduct(@PathVariable("id") Long id) {
        return ResponseEntity.ok(adminService.rejectProduct(id));
    }

    @GetMapping("/products/{id}/bids")
    public ResponseEntity<List<Bid>> getBiddingPanel(@PathVariable("id") Long id) {
        return ResponseEntity.ok(adminService.getBiddingPanel(id));
    }

    @PostMapping("/bids/{id}/select")
    public ResponseEntity<Order> selectWinningBid(@PathVariable("id") Long id) {
        return ResponseEntity.ok(adminService.selectWinningBid(id));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(adminService.getAllOrders());
    }

    @PostMapping("/orders/{id}/payment")
    public ResponseEntity<Order> updatePaymentStatus(@PathVariable("id") Long id, @RequestParam("status") String status) {
        return ResponseEntity.ok(adminService.updatePaymentStatus(id, status));
    }

    @PostMapping("/orders/{id}/delivery")
    public ResponseEntity<Order> updateDeliveryStatus(@PathVariable("id") Long id, @RequestParam("status") String status) {
        return ResponseEntity.ok(adminService.updateDeliveryStatus(id, status));
    }
}
