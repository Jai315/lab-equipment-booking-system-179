import React, { useState, useEffect } from 'react';
import { equipmentService } from '../services/equipmentService';
import { bookingService } from '../services/bookingService';
import { toast } from 'react-hot-toast';
import { BarChart3, TrendingUp, Package, Calendar, Download, Filter, CheckCircle, AlertCircle } from 'lucide-react';

const Reports = () => {
  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedReport, setSelectedReport] = useState('overview');

  useEffect(() => {
    loadReportData();
  }, [selectedPeriod, selectedReport]);

  const loadReportData = async () => {
    try {
      const [equipmentData, bookingsData] = await Promise.all([
        equipmentService.getAllEquipment(),
        bookingService.getAllBookings(),
      ]);
      setEquipment(equipmentData);
      setBookings(bookingsData);
    } catch (error) {
      toast.error('Failed to load report data');
    } finally {
      setLoading(false);
    }
  };

  const getBookingStats = () => {
    const stats = {
      total: bookings.length,
      pending: bookings.filter(b => b.status === 'PENDING').length,
      approved: bookings.filter(b => b.status === 'APPROVED').length,
      rejected: bookings.filter(b => b.status === 'REJECTED').length,
      inUse: bookings.filter(b => b.status === 'IN_USE').length,
      returned: bookings.filter(b => b.status === 'RETURNED').length,
    };
    return stats;
  };

  const getEquipmentStats = () => {
    const stats = {
      total: equipment.length,
      available: equipment.filter(e => e.status === 'AVAILABLE').length,
      inMaintenance: equipment.filter(e => e.status === 'IN_MAINTENANCE').length,
      outOfService: equipment.filter(e => e.status === 'OUT_OF_SERVICE').length,
      reserved: equipment.filter(e => e.status === 'RESERVED').length,
    };
    return stats;
  };

  const getCategoryDistribution = () => {
    const distribution = {};
    equipment.forEach(item => {
      distribution[item.category] = (distribution[item.category] || 0) + 1;
    });
    return distribution;
  };

  const getMostBookedEquipment = () => {
    const bookingCounts = {};
    bookings.forEach(booking => {
      const equipmentName = booking.equipment?.name || 'Unknown';
      bookingCounts[equipmentName] = (bookingCounts[equipmentName] || 0) + 1;
    });
    
    return Object.entries(bookingCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  };

  const handleExport = () => {
    const data = {
      equipment: equipment,
      bookings: bookings,
      equipmentStats: getEquipmentStats(),
      bookingStats: getBookingStats(),
      categoryDistribution: getCategoryDistribution(),
      mostBooked: getMostBookedEquipment(),
      generatedAt: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lab-booking-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Report exported successfully');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const bookingStats = getBookingStats();
  const equipmentStats = getEquipmentStats();
  const categoryDistribution = getCategoryDistribution();
  const mostBooked = getMostBookedEquipment();

  const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        {trend && (
          <div className="flex items-center text-green-600 text-sm">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>{trend}</span>
          </div>
        )}
      </div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600 mt-2">Comprehensive insights into equipment bookings and usage</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Period Filter */}
      <div className="mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-gray-400" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Bookings"
            value={bookingStats.total}
            icon={Calendar}
            color="bg-blue-500"
            trend="+12%"
          />
          <StatCard
            title="Pending Requests"
            value={bookingStats.pending}
            icon={AlertCircle}
            color="bg-yellow-500"
          />
          <StatCard
            title="Approved Bookings"
            value={bookingStats.approved}
            icon={CheckCircle}
            color="bg-green-500"
            trend="+8%"
          />
          <StatCard
            title="Rejected Requests"
            value={bookingStats.rejected}
            icon={AlertCircle}
            color="bg-red-500"
          />
          <StatCard
            title="Currently In Use"
            value={bookingStats.inUse}
            icon={Package}
            color="bg-purple-500"
          />
          <StatCard
            title="Returned Equipment"
            value={bookingStats.returned}
            icon={CheckCircle}
            color="bg-gray-500"
          />
        </div>
      </div>

      {/* Equipment Stats */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Equipment Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Equipment"
            value={equipmentStats.total}
            icon={Package}
            color="bg-blue-500"
          />
          <StatCard
            title="Available"
            value={equipmentStats.available}
            icon={CheckCircle}
            color="bg-green-500"
          />
          <StatCard
            title="In Maintenance"
            value={equipmentStats.inMaintenance}
            icon={AlertCircle}
            color="bg-yellow-500"
          />
          <StatCard
            title="Out of Service"
            value={equipmentStats.outOfService}
            icon={AlertCircle}
            color="bg-red-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Equipment by Category</h2>
          <div className="space-y-3">
            {Object.entries(categoryDistribution).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{category}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(count / equipmentStats.total) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Booked Equipment */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Most Booked Equipment</h2>
          <div className="space-y-3">
            {mostBooked.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{item.name}</span>
                </div>
                <span className="text-sm text-gray-600">{item.count} bookings</span>
              </div>
            ))}
            {mostBooked.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No booking data available</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="divide-y divide-gray-200">
            {bookings.slice(0, 5).map(booking => (
              <div key={booking.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Package className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{booking.equipment?.name}</p>
                      <p className="text-xs text-gray-500">Booked by {booking.user?.fullName}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    booking.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                    booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    booking.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {booking.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
            {bookings.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No recent activity</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
