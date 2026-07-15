package com.labbooking.controller;

import com.labbooking.entity.Equipment;
import com.labbooking.service.EquipmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
@RequiredArgsConstructor
@CrossOrigin(origins = "${cors.allowed.origins}")
public class EquipmentController {
    
    private final EquipmentService equipmentService;
    
    @PostMapping
    public ResponseEntity<Equipment> createEquipment(@RequestBody Equipment equipment) {
        try {
            Equipment createdEquipment = equipmentService.createEquipment(equipment);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdEquipment);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Equipment> getEquipmentById(@PathVariable Long id) {
        try {
            Equipment equipment = equipmentService.getEquipmentById(id);
            return ResponseEntity.ok(equipment);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/code/{equipmentCode}")
    public ResponseEntity<Equipment> getEquipmentByCode(@PathVariable String equipmentCode) {
        return equipmentService.getEquipmentByCode(equipmentCode)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping
    public ResponseEntity<List<Equipment>> getAllEquipment() {
        List<Equipment> equipment = equipmentService.getAllEquipment();
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<Equipment>> getAvailableEquipment() {
        List<Equipment> equipment = equipmentService.getAvailableEquipment();
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Equipment>> getEquipmentByCategory(@PathVariable String category) {
        List<Equipment> equipment = equipmentService.getEquipmentByCategory(category);
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Equipment>> getEquipmentByStatus(@PathVariable Equipment.EquipmentStatus status) {
        List<Equipment> equipment = equipmentService.getEquipmentByStatus(status);
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/search/{keyword}")
    public ResponseEntity<List<Equipment>> searchEquipment(@PathVariable String keyword) {
        List<Equipment> equipment = equipmentService.searchEquipment(keyword);
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/search/available/{keyword}")
    public ResponseEntity<List<Equipment>> searchAvailableEquipment(@PathVariable String keyword) {
        List<Equipment> equipment = equipmentService.searchAvailableEquipment(keyword);
        return ResponseEntity.ok(equipment);
    }
    
    @GetMapping("/rate-range")
    public ResponseEntity<List<Equipment>> getEquipmentByRateRange(
            @RequestParam Double minRate,
            @RequestParam Double maxRate) {
        List<Equipment> equipment = equipmentService.getEquipmentByRateRange(minRate, maxRate);
        return ResponseEntity.ok(equipment);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Equipment> updateEquipment(@PathVariable Long id, @RequestBody Equipment equipmentDetails) {
        try {
            Equipment updatedEquipment = equipmentService.updateEquipment(id, equipmentDetails);
            return ResponseEntity.ok(updatedEquipment);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}/availability")
    public ResponseEntity<Equipment> updateAvailability(
            @PathVariable Long id,
            @RequestParam Integer quantityChange) {
        try {
            Equipment equipment = equipmentService.updateAvailability(id, quantityChange);
            return ResponseEntity.ok(equipment);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<Equipment> updateStatus(
            @PathVariable Long id,
            @RequestParam Equipment.EquipmentStatus status) {
        try {
            Equipment equipment = equipmentService.updateStatus(id, status);
            return ResponseEntity.ok(equipment);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable Long id) {
        try {
            equipmentService.deleteEquipment(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
