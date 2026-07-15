package com.labbooking.service;

import com.labbooking.entity.Equipment;
import com.labbooking.repository.EquipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class EquipmentService {
    
    private final EquipmentRepository equipmentRepository;
    
    public Equipment createEquipment(Equipment equipment) {
        if (equipmentRepository.existsByEquipmentCode(equipment.getEquipmentCode())) {
            throw new RuntimeException("Equipment code already exists");
        }
        
        equipment.setAvailableQuantity(equipment.getTotalQuantity());
        equipment.setStatus(Equipment.EquipmentStatus.AVAILABLE);
        
        return equipmentRepository.save(equipment);
    }
    
    public Equipment updateEquipment(Long id, Equipment equipmentDetails) {
        Equipment equipment = getEquipmentById(id);
        
        if (!equipment.getEquipmentCode().equals(equipmentDetails.getEquipmentCode()) && 
            equipmentRepository.existsByEquipmentCode(equipmentDetails.getEquipmentCode())) {
            throw new RuntimeException("Equipment code already exists");
        }
        
        equipment.setEquipmentCode(equipmentDetails.getEquipmentCode());
        equipment.setName(equipmentDetails.getName());
        equipment.setDescription(equipmentDetails.getDescription());
        equipment.setCategory(equipmentDetails.getCategory());
        equipment.setBrand(equipmentDetails.getBrand());
        equipment.setModel(equipmentDetails.getModel());
        equipment.setTotalQuantity(equipmentDetails.getTotalQuantity());
        equipment.setAvailableQuantity(equipmentDetails.getAvailableQuantity());
        equipment.setStatus(equipmentDetails.getStatus());
        equipment.setLocation(equipmentDetails.getLocation());
        equipment.setDailyRate(equipmentDetails.getDailyRate());
        equipment.setImageUrl(equipmentDetails.getImageUrl());
        equipment.setSpecifications(equipmentDetails.getSpecifications());
        equipment.setMaintenanceNotes(equipmentDetails.getMaintenanceNotes());
        
        return equipmentRepository.save(equipment);
    }
    
    public Equipment getEquipmentById(Long id) {
        return equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipment not found"));
    }
    
    public Optional<Equipment> getEquipmentByCode(String equipmentCode) {
        return equipmentRepository.findByEquipmentCode(equipmentCode);
    }
    
    public List<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }
    
    public List<Equipment> getAvailableEquipment() {
        return equipmentRepository.findAvailableEquipment();
    }
    
    public List<Equipment> getEquipmentByCategory(String category) {
        return equipmentRepository.findByCategory(category);
    }
    
    public List<Equipment> getEquipmentByStatus(Equipment.EquipmentStatus status) {
        return equipmentRepository.findByStatus(status);
    }
    
    public List<Equipment> searchEquipment(String keyword) {
        return equipmentRepository.searchEquipment(keyword);
    }
    
    public List<Equipment> searchAvailableEquipment(String keyword) {
        return equipmentRepository.searchAvailableEquipment(keyword);
    }
    
    public List<Equipment> getEquipmentByRateRange(Double minRate, Double maxRate) {
        return equipmentRepository.findByRateRange(minRate, maxRate);
    }
    
    public void deleteEquipment(Long id) {
        Equipment equipment = getEquipmentById(id);
        equipmentRepository.delete(equipment);
    }
    
    public Equipment updateAvailability(Long id, Integer quantityChange) {
        Equipment equipment = getEquipmentById(id);
        int newQuantity = equipment.getAvailableQuantity() + quantityChange;
        
        if (newQuantity < 0) {
            throw new RuntimeException("Insufficient available quantity");
        }
        
        if (newQuantity == 0) {
            equipment.setStatus(Equipment.EquipmentStatus.RESERVED);
        } else if (newQuantity > 0 && equipment.getStatus() == Equipment.EquipmentStatus.RESERVED) {
            equipment.setStatus(Equipment.EquipmentStatus.AVAILABLE);
        }
        
        equipment.setAvailableQuantity(newQuantity);
        return equipmentRepository.save(equipment);
    }
    
    public Equipment updateStatus(Long id, Equipment.EquipmentStatus status) {
        Equipment equipment = getEquipmentById(id);
        equipment.setStatus(status);
        return equipmentRepository.save(equipment);
    }
}
