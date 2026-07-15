import api from './api';

export const bookingService = {
  getAllBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  getBookingsByUser: async (userId) => {
    const response = await api.get(`/bookings/user/${userId}`);
    return response.data;
  },

  getPendingBookings: async () => {
    const response = await api.get('/bookings/pending');
    return response.data;
  },

  getBookingsByStatus: async (status) => {
    const response = await api.get(`/bookings/status/${status}`);
    return response.data;
  },

  createBooking: async (bookingData, userId) => {
    const response = await api.post(`/bookings?userId=${userId}`, bookingData);
    return response.data;
  },

  updateBooking: async (id, bookingData) => {
    const response = await api.put(`/bookings/${id}`, bookingData);
    return response.data;
  },

  approveBooking: async (id, approvedBy) => {
    const response = await api.put(`/bookings/${id}/approve?approvedBy=${approvedBy}`);
    return response.data;
  },

  rejectBooking: async (id, rejectionReason) => {
    const response = await api.put(`/bookings/${id}/reject?rejectionReason=${rejectionReason}`);
    return response.data;
  },

  startBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/start`);
    return response.data;
  },

  returnBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/return`);
    return response.data;
  },

  cancelBooking: async (id) => {
    const response = await api.put(`/bookings/${id}/cancel`);
    return response.data;
  },

  deleteBooking: async (id) => {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  },
};
