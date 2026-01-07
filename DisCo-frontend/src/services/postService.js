import api from './api'

const getAuthHeader = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const postService = {
  getPosts: async (params = {}) => {
    const response = await api.get('/api/posts', { params })
    console.log("Post response data",response.data)
    return response.data
  },

  getPost: async (postId) => {
    const response = await api.get(`/api/posts/${postId}`)
    return response.data
  },
   getCommunityPosts: async (communityId) => {
    const res = await api.get(`/api/communities/${communityId}/posts`)
    return res.data
  },

   getUserPosts: async (username) => {
    const res = await api.get(`/api/users/${username}/posts`)
    return res.data
  },

  createPost: async (postData) => {
    console.log("Sending PostData to Backend:", postData);
    const token = localStorage.getItem("token")
    const response = await api.post(
      '/api/posts',
      postData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      }
    )
    console.log("Backend Response:", response.data);
    return response.data
  },

   updatePost: async (id, postData) => {
    console.log("Updating Post ID:", id, "with data:", postData);
    const token = localStorage.getItem("token")
    if (!token) throw new Error("Not authenticated")
      
    const response = await api.put(
      `/api/posts/${id}`,
      postData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      }
    )
    console.log("Backend Response:", response.data);
    return response.data
  },
 hidePost: async (postId) => {
    const token = localStorage.getItem('token')
    if (!token) throw new Error('Not authenticated')

    const response = await api.put(
      `/api/posts/${postId}/hide`,
      {}, // ✅ body (empty)
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data
  },

  getHiddenPosts: async (userId) => {
    const res = await api.get(`/api/users/${userId}/posts/hidden`)
    return res.data
  },
  
  // deletePost:async (postId) => {
  //   api.delete(`/posts/${postId}`)
  // },

  // postService.js
deletePost: async (postId) => {
  const response = await api.delete(`/api/posts/${postId}`); // Ensure /api/ prefix if needed
  return response.data;
},


  votePost: async (postId,value) => {
    const response = await api.post(`/api/votes/${postId}?value=${value}`);
    return { id: postId, ...response.data };
  },
  

  // getComments: async (postId, params = {}) => {
  //   const response = await api.get(`/api/posts/${postId}/comments`, { params })
  //   return response.data
  // },

  // addComment: async (postId, commentData) => {
  //   const response = await api.post(`/api/posts/${postId}/comments`, commentData)
  //   return response.data
  // },

  getComments: async (postId, params = {}) => {
      const response = await api.get(`/api/comments/post/${postId}`, { params })
      return response.data
    },
  
  
    addComment: async (postId, commentData) => {
      const response = await api.post(`/api/comments/post/${postId}`, commentData,
        {
          headers: getAuthHeader()
        }
      )
      return response.data
    },
}

export default postService