import api from './api'

// Helper to get JWT from localStorage

const getAuthHeader = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}
const communityService = {
  getCommunities: async (params = {}) => {
    const response = await api.get('/api/communities', {
      params,
      headers: getAuthHeader(),
    })
    return response.data
  },

  getCommunity: async (id) => {
    const response = await api.get(`/api/communities/${id}`, {
      headers: getAuthHeader(),
    })
    console.log("Comunity ", response.data)
    return response.data
  },

  getMembers: async (communityId) => {
    try {
      const res = await api.get(`/api/communities/${communityId}/members`, {
        headers: getAuthHeader()
      })
      console.log("ress",res.data)
      return res.data;
    } catch (err) {
      console.error('Failed to fetch members', err)
      return []
    }
  },

  isMember: async (communityId) => {
    try {
      const res = await api.get(`/api/communities/${communityId}/is-member`, {
        headers: getAuthHeader()
      })
      return res.data
    } catch (err) {
      console.error('Failed to check membership', err)
      return false
    }
  },


  joinCommunity: async (communityId) => {
    const response = await api.post(
      `/api/communities/${communityId}/join`,
      null,
      { headers: getAuthHeader() }
    );
    return response.data; // should return { isMember: true, memberCount: X }
  },

  leaveCommunity: async (communityId) => {
    const response = await api.post(
      `/api/communities/${communityId}/leave`,
      null,
      { headers: getAuthHeader() }
    );
    return response.data; // should return { isMember: false, memberCount: X }
  },


  createCommunity: async (communityData) => {
  // const formData = new FormData()
  // formData.append('name', communityData.name)
  // formData.append('slug', communityData.slug)
  // formData.append('description', communityData.description)
  // formData.append('isPrivate', String(communityData.isPrivate))

  // if (communityData.image) {
  //   formData.append('image', communityData.image)
  // }
  // console.log("headers", getAuthHeader())
  // const response = await api.post(
  //   '/api/communities',
  //   formData,
  //   { headers: getAuthHeader().Authorization }
  // )

  // return response.data
//   const formData = new FormData()
// formData.append('name', communityData.name)
// formData.append('description', communityData.description)
// formData.append('slug', communityData.slug)
// formData.append('isPrivate', communityData.isPrivate === true)

const formData = new FormData()
console.log("cd",communityData)

if (communityData.name) {
  formData.append("name", communityData.name)
}

if (communityData.description) {
  formData.append("description", communityData.description)
}

formData.append("isPrivate", String(communityData.isPrivate ?? false))

if (communityData.image instanceof File) {
  formData.append("image", communityData.image)
}


if (communityData.image) {
  formData.append('image', communityData.image)
}

const response = await api.post(
  '/api/communities',
  formData,
  {
    headers: {
      Authorization: getAuthHeader().Authorization
    }
  }
)

return response.data
}



}

export default communityService
