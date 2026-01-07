import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import userService from '../../services/userService'

// --- Async actions ---
export const fetchCurrentUser = createAsyncThunk(
  'users/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const data = await userService.getMe()
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const fetchUserByUsername = createAsyncThunk(
  'users/fetchUserByUsername',
  async (username, { rejectWithValue }) => {
    try {
      const data = await userService.getUserByUsername(username)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const updateProfile = createAsyncThunk(
  'users/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      const data = await userService.updateMe(profileData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const updateAvatar = createAsyncThunk(
  'users/updateAvatar',
  async (file, { rejectWithValue }) => {
    try {
      const data = await userService.updateAvatar(file)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const changePassword = createAsyncThunk(
  'users/changePassword',
  async (passwordData, { rejectWithValue }) => {
    try {
      const data = await userService.changePassword(passwordData)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

export const searchUsers = createAsyncThunk(
  'users/searchUsers',
  async (query, { rejectWithValue }) => {
    try {
      const data = await userService.searchUsers(query)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message)
    }
  }
)

// --- Slice ---
const initialState = {
  currentUser: null,
  profileUser: null,
  users: [],
  loading: false,
  error: null,
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearProfile: (state) => {
      state.profileUser = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCurrentUser
      .addCase(fetchCurrentUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => { state.loading = false; state.currentUser = action.payload })
      .addCase(fetchCurrentUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      // fetchUserByUsername
      .addCase(fetchUserByUsername.pending, (state) => { state.loading = true; state.error = null })
      .addCase(fetchUserByUsername.fulfilled, (state, action) => { state.loading = false; state.profileUser = action.payload })
      .addCase(fetchUserByUsername.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      // updateProfile
      .addCase(updateProfile.pending, (state) => { state.loading = true; state.error = null })
      .addCase(updateProfile.fulfilled, (state, action) => { 
        state.loading = false
        state.currentUser = action.payload
        state.profileUser = action.payload
      })
      .addCase(updateProfile.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      // updateAvatar
      .addCase(updateAvatar.pending, (state) => { state.loading = true; state.error = null })
      .addCase(updateAvatar.fulfilled, (state, action) => { 
        state.loading = false
        if (state.currentUser) state.currentUser.avatarUrl = action.payload.avatarUrl
        if (state.profileUser) state.profileUser.avatarUrl = action.payload.avatarUrl
      })
      .addCase(updateAvatar.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      // changePassword
      .addCase(changePassword.pending, (state) => { state.loading = true; state.error = null })
      .addCase(changePassword.fulfilled, (state) => { state.loading = false })
      .addCase(changePassword.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      // searchUsers
      .addCase(searchUsers.pending, (state) => { state.loading = true; state.error = null })
      .addCase(searchUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload })
      .addCase(searchUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  }
})

export const { clearProfile } = usersSlice.actions
export default usersSlice.reducer
