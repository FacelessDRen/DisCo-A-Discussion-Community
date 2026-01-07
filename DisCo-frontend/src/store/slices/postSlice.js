import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import postService from '../../services/postService';

// Fetch all posts
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await postService.getPosts(params);
      // Ensure backend returns an array
      return Array.isArray(response) ? response : response?.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchPostById = createAsyncThunk(
  'posts/fetchPostById',
  async (postId, { rejectWithValue }) => {
    try {
      return await postService.getPost(postId)
    } catch (err) {
      return rejectWithValue(err.response?.data || 'Failed to fetch post')
    }
  }
)


export const fetchCommunityPosts = createAsyncThunk(
  'posts/fetchCommunityPosts',
  async (communityId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/communities/${communityId}/posts`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const fetchUserPosts = createAsyncThunk(
  'posts/fetchUserPosts',
  async (username, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/users/${username}/posts`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)
// Vote on a post
export const votePost = createAsyncThunk(
  'posts/votePost',
  async ({ id, vote }, { rejectWithValue }) => {
    try {
      const response = await postService.votePost(id, vote);
      return { id, score: response.score, userVote: response.userVote };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Create a post
export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const response = await postService.createPost(postData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'posts/update',
  async ({ id, formData }) => {
    const res = await api.put(`/posts/${id}`, formData)
    return res.data
  }
)


const initialState = {
  posts: [],
  loading: false,
  error: null,
  pagination: {
    page: 0,
    totalPages: 0,
    totalElements: 0,
    hasNext: false,
    hasPrevious: false
  }
};

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearPosts: (state) => {
      state.posts = [];
      state.pagination = initialState.pagination;
    },
    // setPosts: (state, action) => {
    //   state.posts = action.payload.map(p => ({
    //     ...p,
    //     score: p.score ?? 0,
    //     userVote: p.userVote ?? 0
    //   }));
    // }


  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        const postsData = Array.isArray(action.payload) ? action.payload : [];
        state.posts = postsData.map(p => ({
          ...p,
          score: p.score ?? 0,
          userVote: p.userVote ?? 0
        }));
        state.pagination = {
          page: 0,
          totalPages: 1,
          totalElements: postsData.length,
          hasNext: false,
          hasPrevious: false
        };
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(votePost.fulfilled, (state, action) => {
        const { id, score, userVote } = action.payload;
        const index = state.posts.findIndex(post => post.id === id);
        if (index !== -1) {
          state.posts[index] = { ...state.posts[index], score, userVote };
        }
      })
      
      .addCase(createPost.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false
        state.posts.unshift(action.payload) // add new post on top
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
       .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          p => p.id === action.payload.id
        )
        if (index !== -1) {
          state.list[index] = action.payload
        }
      })
       .addCase(fetchCommunityPosts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCommunityPosts.fulfilled, (state, action) => {
        state.loading = false
        state.posts = action.payload
      })
      .addCase(fetchCommunityPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(fetchPostById.pending, (state) => {
      state.loading = true
      state.currentPost = null
    })
    .addCase(fetchPostById.fulfilled, (state, action) => {
      state.loading = false
      state.currentPost = action.payload
    })
    .addCase(fetchPostById.rejected, (state) => {
      state.loading = false
      state.currentPost = null
    })

  }
});

export const { clearPosts} = postSlice.actions;
export default postSlice.reducer;
