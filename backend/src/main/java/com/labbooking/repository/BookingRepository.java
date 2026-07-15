package com.labbooking.repository;

import com.labbooking.entity.Booking;
import com.labbooking.entity.Equipment;
import com.labbooking.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUser(User user);

    List<Booking> findByEquipment(Equipment equipment);

    List<Booking> findByStatus(Booking.BookingStatus status);

    List<Booking> findByUserAndStatus(User user, Booking.BookingStatus status);

    List<Booking> findByEquipmentAndStatus(Equipment equipment, Booking.BookingStatus status);

    @Query("SELECT b FROM Booking b WHERE b.user.id = :userId AND b.status = :status")
    List<Booking> findByUserIdAndStatus(@Param("userId") Long userId, @Param("status") Booking.BookingStatus status);

    @Query("SELECT b FROM Booking b WHERE b.equipment.id = :equipmentId AND b.status = :status")
    List<Booking> findByEquipmentIdAndStatus(@Param("equipmentId") Long equipmentId,
            @Param("status") Booking.BookingStatus status);

    @Query("SELECT b FROM Booking b WHERE b.startDate BETWEEN :start AND :end OR b.endDate BETWEEN :start AND :end")
    List<Booking> findByDateRange(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT b FROM Booking b WHERE b.equipment.id = :equipmentId AND b.status NOT IN ('CANCELLED', 'REJECTED', 'RETURNED') AND ((b.startDate <= :endDate AND b.endDate >= :startDate))")
    List<Booking> findOverlappingBookings(@Param("equipmentId") Long equipmentId,
            @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);

    @Query("SELECT b FROM Booking b WHERE b.status = 'PENDING' ORDER BY b.createdAt ASC")
    List<Booking> findPendingBookings();

    @Query("SELECT b FROM Booking b WHERE b.status = 'APPROVED' AND b.endDate < :currentDate")
    List<Booking> findOverdueBookings(@Param("currentDate") LocalDateTime currentDate);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.equipment.id = :equipmentId AND b.status = 'IN_USE'")
    Long countActiveBookingsByEquipment(@Param("equipmentId") Long equipmentId);

    @Query("SELECT b FROM Booking b WHERE b.user.fullName LIKE %:keyword% OR b.equipment.name LIKE %:keyword% OR b.purpose LIKE %:keyword%")
    List<Booking> searchBookings(@Param("keyword") String keyword);
}
