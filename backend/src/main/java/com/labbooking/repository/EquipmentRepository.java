package com.labbooking.repository;

import com.labbooking.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    
    Optional<Equipment> findByEquipmentCode(String equipmentCode);
    
    boolean existsByEquipmentCode(String equipmentCode);
    
    List<Equipment> findByCategory(String category);
    
    List<Equipment> findByStatus(Equipment.EquipmentStatus status);
    
    List<Equipment> findByBrand(String brand);
    
    List<Equipment> findByLocation(String location);
    
    @Query("SELECT e FROM Equipment e WHERE e.availableQuantity > 0")
    List<Equipment> findAvailableEquipment();
    
    @Query("SELECT e FROM Equipment e WHERE e.name LIKE %:keyword% OR e.description LIKE %:keyword% OR e.equipmentCode LIKE %:keyword% OR e.category LIKE %:keyword%")
    List<Equipment> searchEquipment(@Param("keyword") String keyword);
    
    @Query("SELECT e FROM Equipment e WHERE e.availableQuantity > 0 AND (e.name LIKE %:keyword% OR e.description LIKE %:keyword% OR e.equipmentCode LIKE %:keyword% OR e.category LIKE %:keyword%)")
    List<Equipment> searchAvailableEquipment(@Param("keyword") String keyword);
    
    @Query("SELECT e FROM Equipment e WHERE e.dailyRate BETWEEN :minRate AND :maxRate")
    List<Equipment> findByRateRange(@Param("minRate") Double minRate, @Param("maxRate") Double maxRate);
}
