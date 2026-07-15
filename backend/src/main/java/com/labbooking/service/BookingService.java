package com.labbooking.service;

import com.labbooking.entity.Booking;
import com.labbooking.entity.Equipment;
import com.labbooking.entity.User;
import com.labbooking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingService {

    private final BookingRepository bookingRepository;
    private final EquipmentService equipmentService;
    private final UserService userService;

    public Booking createBooking(Booking booking, Long userId) {
        User user = userService.getUserById(userId);
        Equipment equipment = equipmentService.getEquipmentById(booking.getEquipment().getId());

        // Validate equipment availability
        if (equipment.getAvailableQuantity() < booking.getQuantity()) {
            throw new RuntimeException("Insufficient equipment available");
        }

        // Validate date range
        if (booking.getStartDate().isAfter(booking.getEndDate())) {
            throw new RuntimeException("Start date must be before end date");
        }

        if (booking.getStartDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Start date must be in the future");
        }

        // Check for overlapping bookings
        List<Booking> overlappingBookings = bookingRepository.findOverlappingBookings(
                equipment.getId(),
                booking.getStartDate(),
                booking.getEndDate());

        int totalRequested = booking.getQuantity() + overlappingBookings.stream()
                .mapToInt(Booking::getQuantity)
                .sum();

        if (totalRequested > equipment.getAvailableQuantity()) {
            throw new RuntimeException("Equipment not available for the requested dates");
        }

        booking.setUser(user);
        booking.setEquipment(equipment);
        booking.setStatus(Booking.BookingStatus.PENDING);

        // Update equipment availability
        equipmentService.updateAvailability(equipment.getId(), -booking.getQuantity());

        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking bookingDetails) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() != Booking.BookingStatus.PENDING) {
            throw new RuntimeException("Can only update pending bookings");
        }

        booking.setQuantity(bookingDetails.getQuantity());
        booking.setStartDate(bookingDetails.getStartDate());
        booking.setEndDate(bookingDetails.getEndDate());
        booking.setPurpose(bookingDetails.getPurpose());
        booking.setProjectDetails(bookingDetails.getProjectDetails());
        booking.setNotes(bookingDetails.getNotes());

        return bookingRepository.save(booking);
    }

    public Booking approveBooking(Long id, String approvedBy) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() != Booking.BookingStatus.PENDING) {
            throw new RuntimeException("Can only approve pending bookings");
        }

        booking.setStatus(Booking.BookingStatus.APPROVED);
        booking.setApprovedBy(approvedBy);
        booking.setApprovedAt(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    public Booking rejectBooking(Long id, String rejectionReason) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() != Booking.BookingStatus.PENDING) {
            throw new RuntimeException("Can only reject pending bookings");
        }

        booking.setStatus(Booking.BookingStatus.REJECTED);
        booking.setRejectionReason(rejectionReason);

        // Restore equipment availability
        equipmentService.updateAvailability(booking.getEquipment().getId(), booking.getQuantity());

        return bookingRepository.save(booking);
    }

    public Booking startBooking(Long id) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() != Booking.BookingStatus.APPROVED) {
            throw new RuntimeException("Can only start approved bookings");
        }

        booking.setStatus(Booking.BookingStatus.IN_USE);

        return bookingRepository.save(booking);
    }

    public Booking returnBooking(Long id) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() != Booking.BookingStatus.IN_USE) {
            throw new RuntimeException("Can only return bookings that are in use");
        }

        booking.setStatus(Booking.BookingStatus.RETURNED);
        booking.setReturnedAt(LocalDateTime.now());

        // Restore equipment availability
        equipmentService.updateAvailability(booking.getEquipment().getId(), booking.getQuantity());

        return bookingRepository.save(booking);
    }

    public Booking cancelBooking(Long id) {
        Booking booking = getBookingById(id);

        if (booking.getStatus() == Booking.BookingStatus.RETURNED ||
                booking.getStatus() == Booking.BookingStatus.REJECTED) {
            throw new RuntimeException("Cannot cancel returned or rejected bookings");
        }

        booking.setStatus(Booking.BookingStatus.CANCELLED);

        // Restore equipment availability if not already returned
        if (booking.getStatus() != Booking.BookingStatus.RETURNED) {
            equipmentService.updateAvailability(booking.getEquipment().getId(), booking.getQuantity());
        }

        return bookingRepository.save(booking);
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByUser(Long userId) {
        User user = userService.getUserById(userId);
        return bookingRepository.findByUser(user);
    }

    public List<Booking> getBookingsByEquipment(Long equipmentId) {
        Equipment equipment = equipmentService.getEquipmentById(equipmentId);
        return bookingRepository.findByEquipment(equipment);
    }

    public List<Booking> getBookingsByStatus(Booking.BookingStatus status) {
        return bookingRepository.findByStatus(status);
    }

    public List<Booking> getPendingBookings() {
        return bookingRepository.findPendingBookings();
    }

    public List<Booking> getOverdueBookings() {
        return bookingRepository.findOverdueBookings(LocalDateTime.now());
    }

    public List<Booking> searchBookings(String keyword) {
        return bookingRepository.searchBookings(keyword);
    }

    public List<Booking> getBookingsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return bookingRepository.findByDateRange(startDate, endDate);
    }

    public void deleteBooking(Long id) {
        Booking booking = getBookingById(id);

        // Restore equipment availability if booking is active
        if (booking.getStatus() == Booking.BookingStatus.IN_USE ||
                booking.getStatus() == Booking.BookingStatus.APPROVED ||
                booking.getStatus() == Booking.BookingStatus.PENDING) {
            equipmentService.updateAvailability(booking.getEquipment().getId(), booking.getQuantity());
        }

        bookingRepository.delete(booking);
    }
}
