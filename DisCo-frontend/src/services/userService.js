import api from './api' // Axios instance with baseURL
const getAuthHeader = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const userService = {

  // Get current logged-in user
  getMe: async () => {
    const response = await api.get('/api/users/me')
    return response.data
  },

  // Get user by username
  getUserByUsername: async (username) => {
    const response = await api.get(`/api/users/search?search=${username}`)
    // Assuming API returns array, pick first match
    return response.data[0] || null
  },

  // Update profile
  updateMe: async ({ username, bio }) => {
    const response = await api.put('/api/users/me', { displayName: username, bio })
    return response.data
  },

  // Update avatar
  updateAvatar: async (file) => {
    const formData = new FormData()
    formData.append('avatar', file)

    const response = await api.put('/api/users/me/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  // Change password
  changePassword: async ({ oldPassword, newPassword }) => {
    const response = await api.put('/api/users/me', { oldPassword, newPassword })
    return response.data
  },

  // Search users
  searchUsers: async (query) => {
    const response = await api.get(`/api/users/search?search=${query}`)
    return response.data
  },

}

export default userService
