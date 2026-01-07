import api from './api'

const authService = {
  login: async (credentials) => {
    const formData = new FormData()
    formData.append("usernameOrEmail", credentials.username)
    formData.append("password", credentials.password)
    console.log("Form data",formData)
    const response = await api.post('/api/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });

    return response.data
  },

  // register: async (userData) => {
  //    console.log("Register payload:", JSON.stringify(userData, null, 2))
  //   const response = await api.post('/auth/register', userData)
  //   return response.data
  // },

  register: async (userData) => {
    const formData = new FormData()

    formData.append("username", userData.username)
    formData.append("email", userData.email)
    formData.append("password", userData.password)
    console.log("Form data",formData)
    if (userData.displayName) {
      formData.append("displayName", userData.displayName)
    }

    if (userData.avatar) {
      formData.append("avatar", userData.avatar) // File object
    }

    const response = await api.post('/api/auth/register', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });

    return response.data
  },

  getCurrentUser: async () => {
    const response = await api.get('/api/users/me')
    console.log("User date",response.data)
    return response.data
  },

  logout: () => {
    localStorage.removeItem('token')
  },
}

export default authService