import api from './api';

export const equipmentService = {
  getAllEquipment: async () => {
    const response = await api.get('/equipment');
    return response.data;
  },

  getAvailableEquipment: async () => {
    const response = await api.get('/equipment/available');
    return response.data;
  },

  getEquipmentById: async (id) => {
    const response = await api.get(`/equipment/${id}`);
    return response.data;
  },

  getEquipmentByCategory: async (category) => {
    const response = await api.get(`/equipment/category/${category}`);
    return response.data;
  },

  searchEquipment: async (keyword) => {
    const response = await api.get(`/equipment/search/${keyword}`);
    return response.data;
  },

  createEquipment: async (equipmentData) => {
    const response = await api.post('/equipment', equipmentData);
    return response.data;
  },

  updateEquipment: async (id, equipmentData) => {
    const response = await api.put(`/equipment/${id}`, equipmentData);
    return response.data;
  },

  deleteEquipment: async (id) => {
    const response = await api.delete(`/equipment/${id}`);
    return response.data;
  },
};
