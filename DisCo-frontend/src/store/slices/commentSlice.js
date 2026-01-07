import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import postService from '../../services/postService'

// Fetch comments for a post
export const fetchComments = createAsyncThunk(
  'comments/fetchComments',
  async ({ postId, params }, { rejectWithValue }) => {
    try {
      const response = await postService.getComments(postId, params)
      return { postId, comments: response } // Array of comments
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

// Add a comment or reply
export const addComment = createAsyncThunk(
  'comments/addComment',
  async ({ postId, content, parentId }, { rejectWithValue }) => {
    try {
      const response = await postService.addComment(postId, { content, parentId })
      return { postId, comment: response }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

// Vote a comment
export const voteComment = createAsyncThunk(
  'comments/voteComment',
  async ({ commentId, vote }, { rejectWithValue }) => {
    try {
      const response = await postService.voteComment(commentId, vote)
      // response should include: { id, score, userVote }
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

const initialState = {
  comments: {}, // { postId: [comments tree] }
  loading: false,
  error: null,
}

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        const { postId, comments } = action.payload
        state.loading = false
        // Build nested tree
        const map = new Map()
        comments.forEach(c => map.set(c.id, { ...c, children: [] }))
        const roots = []
        comments.forEach(c => {
          if (c.parentId) {
            const parent = map.get(c.parentId)
            if (parent) parent.children.push(map.get(c.id))
          } else {
            roots.push(map.get(c.id))
          }
        })
        state.comments[postId] = roots
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || action.error.message
      })
      .addCase(addComment.fulfilled, (state, action) => {
        const { postId, comment } = action.payload
        if (!state.comments[postId]) state.comments[postId] = []

        if (!comment.parentId) {
          // Top-level comment
          state.comments[postId].unshift({ ...comment, children: [] })
        } else {
          // Nested reply
          const addReplyToParent = (list) => {
            for (let c of list) {
              if (c.id === comment.parentId) {
                if (!c.children) c.children = []
                c.children.push({ ...comment, children: [] })
                return true
              }
              if (c.children && addReplyToParent(c.children)) return true
            }
            return false
          }
          addReplyToParent(state.comments[postId])
        }
      })
      .addCase(voteComment.fulfilled, (state, action) => {
        const updated = action.payload
        const updateVote = (list) => {
          for (let c of list) {
            if (c.id === updated.id) {
              c.score = updated.score
              c.userVote = updated.userVote
              return true
            }
            if (c.children && updateVote(c.children)) return true
          }
          return false
        }
        Object.values(state.comments).forEach(postComments => updateVote(postComments))
      })
  }
})

export default commentSlice.reducer
