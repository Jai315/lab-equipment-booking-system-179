import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/bookingService';
import { toast } from 'react-hot-toast';
import { CheckCircle, XCircle, Clock, Package, User, Calendar, AlertCircle } from 'lucide-react';

const ApprovalWorkflow = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [rejectModal, setRejectModal] = useState({ show: false, bookingId: null, reason: '' });

  useEffect(() => {
    loadBookings();
  }, [filter]);

  const loadBookings = async () => {
    try {
      let data;
      if (filter === 'pending') {
        data = await bookingService.getPendingBookings();
      } else {
        data = await bookingService.getBookingsByStatus(filter.toUpperCase());
      }
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await bookingService.approveBooking(id, 'Lab Assistant');
      toast.success('Booking approved successfully');
      loadBookings();
    } catch (error) {
      toast.error('Failed to approve booking');
    }
  };

  const handleReject = async () => {
    try {
      await bookingService.rejectBooking(rejectModal.bookingId, rejectModal.reason);
      toast.success('Booking rejected successfully');
      setRejectModal({ show: false, bookingId: null, reason: '' });
      loadBookings();
    } catch (error) {
      toast.error('Failed to reject booking');
    }
  };

  const handleStartBooking = async (id) => {
    try {
      await bookingService.startBooking(id);
      toast.success('Booking started successfully');
      loadBookings();
    } catch (error) {
      toast.error('Failed to start booking');
    }
  };

  const handleReturnBooking = async (id) => {
    try {
      await bookingService.returnBooking(id);
      toast.success('Equipment returned successfully');
      loadBookings();
    } catch (error) {
      toast.error('Failed to return equipment');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'IN_USE':
        return 'bg-blue-100 text-blue-800';
      case 'RETURNED':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Approval Workflow</h1>
        <p className="text-gray-600 mt-2">Review and manage equipment booking requests</p>
      </div>

      <div className="mb-6">
        <div className="flex space-x-2">
          {['pending', 'approved', 'rejected', 'in_use', 'returned'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {bookings.map(booking => (
          <div key={booking.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <Package className="h-6 w-6 text-blue-600" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{booking.equipment?.name}</h3>
                  <p className="text-sm text-gray-600">Code: {booking.equipment?.equipmentCode}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                {booking.status.replace('_', ' ')}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>Student: {booking.user?.fullName}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="h-4 w-4" />
                <span>ID: {booking.user?.studentId}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Start: {formatDate(booking.startDate)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>End: {formatDate(booking.endDate)}</span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Purpose:</span> {booking.purpose}
              </p>
              {booking.projectDetails && (
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">Project:</span> {booking.projectDetails}
                </p>
              )}
            </div>

            <div className="flex justify-between items-center">
              <p className="text-xs text-gray-500">
                Requested on: {formatDate(booking.createdAt)}
              </p>
              <div className="flex space-x-2">
                {booking.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => handleApprove(booking.id)}
                      className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => setRejectModal({ show: true, bookingId: booking.id, reason: '' })}
                      className="flex items-center space-x-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Reject</span>
                    </button>
                  </>
                )}
                {booking.status === 'APPROVED' && (
                  <button
                    onClick={() => handleStartBooking(booking.id)}
                    className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Start Booking</span>
                  </button>
                )}
                {booking.status === 'IN_USE' && (
                  <button
                    onClick={() => handleReturnBooking(booking.id)}
                    className="flex items-center space-x-1 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors text-sm font-medium"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Return Equipment</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {bookings.length === 0 && (
          <div className="text-center py-12">
            <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No bookings found</p>
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {rejectModal.show && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Reject Booking</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Rejection Reason</label>
              <textarea
                value={rejectModal.reason}
                onChange={(e) => setRejectModal({ ...rejectModal, reason: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                required
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setRejectModal({ show: false, bookingId: null, reason: '' })}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalWorkflow;
