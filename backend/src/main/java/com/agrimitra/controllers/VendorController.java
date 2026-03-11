package com.agrimitra.controllers;

import com.agrimitra.dto.BidRequest;
import com.agrimitra.entities.Bid;
import com.agrimitra.entities.Product;
import com.agrimitra.services.VendorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vendor")
@RequiredArgsConstructor
public class VendorController {

    private final VendorService vendorService;

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAvailableProducts() {
        return ResponseEntity.ok(vendorService.getAvailableProducts());
    }

    @PostMapping("/bids")
    public ResponseEntity<Bid> placeBid(@RequestBody BidRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(vendorService.placeBid(auth.getName(), request));
    }

    @GetMapping("/bids")
    public ResponseEntity<List<Bid>> getMyBids() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(vendorService.getMyBids(auth.getName()));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<com.agrimitra.entities.Order>> getMyOrders() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(vendorService.getMyOrders(auth.getName()));
    }

    @PostMapping("/orders/{id}/pay")
    public ResponseEntity<com.agrimitra.entities.Order> payOrder(@PathVariable("id") Long id) {
        return ResponseEntity.ok(vendorService.payOrder(id));
    }

    @PostMapping("/orders/{id}/rate")
    public ResponseEntity<com.agrimitra.entities.Order> submitRating(@PathVariable("id") Long id, @RequestParam("stars") Integer stars) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(vendorService.submitRating(auth.getName(), id, stars));
    }

    @PostMapping("/orders/{id}/confirm-delivery")
    public ResponseEntity<com.agrimitra.entities.Order> confirmDelivery(@PathVariable("id") Long id) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return ResponseEntity.ok(vendorService.confirmDelivery(auth.getName(), id));
    }
}
