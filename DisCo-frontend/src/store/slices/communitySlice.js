import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import communityService from '../../services/communityService'
import api from '../../services/api'

// ================= THUNKS =================

export const fetchCommunities = createAsyncThunk(
  'communities/fetchCommunities',
  async (params, { rejectWithValue }) => {
    try {
      return await communityService.getCommunities(params)
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

export const fetchCommunity = createAsyncThunk(
  'communities/fetchCommunity',
  async (id, { rejectWithValue }) => {
    try {
      return await communityService.getCommunity(id)
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

export const fetchCommunityMembers = createAsyncThunk(
  'communities/fetchCommunityMembers',
  async (communityId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/communities/${communityId}/members`)
      return res.data
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

export const joinCommunity = createAsyncThunk(
  'communities/joinCommunity',
  async (communityId, { rejectWithValue }) => {
    try {
      return await communityService.joinCommunity(communityId)
      // { communityId, member, memberCount }
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

export const leaveCommunity = createAsyncThunk(
  'communities/leaveCommunity',
  async (communityId, { rejectWithValue }) => {
    try {
      return await communityService.leaveCommunity(communityId)
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

export const createCommunity = createAsyncThunk(
  'communities/createCommunity',
  async (formData, { rejectWithValue }) => {
    try {
      return await communityService.createCommunity(formData)
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message)
    }
  }
)

// ================= STATE =================

const initialState = {
  communities: [],
  selectedCommunity: null,
  userCommunities: [],
  members: [],
  loading: false,
  error: null,
}

// ================= SLICE =================

const communitySlice = createSlice({
  name: 'communities',
  initialState,
  reducers: {
    clearCurrentCommunity: (state) => {
      state.selectedCommunity = null
    },
  },
  extraReducers: (builder) => {
    builder

      // ---------- FETCH LIST ----------
      .addCase(fetchCommunities.fulfilled, (state, action) => {
        state.communities = action.payload
      })

      // ---------- FETCH SINGLE ----------
      .addCase(fetchCommunity.fulfilled, (state, action) => {
        state.selectedCommunity = action.payload
      })

      // ---------- FETCH MEMBERS ----------
      .addCase(fetchCommunityMembers.fulfilled, (state, action) => {
        state.members = action.payload
      })

      // ---------- JOIN ----------
      .addCase(joinCommunity.fulfilled, (state, action) => {
        const { communityId, member, memberCount } = action.payload

        // selectedCommunity
        if (state.selectedCommunity?.id === communityId) {
          state.selectedCommunity.member = member
          state.selectedCommunity.memberCount = memberCount
        }

        // communities list
        const c = state.communities.find(c => c.id === communityId)
        if (c) {
          c.member = member
          c.memberCount = memberCount
        }

        // userCommunities
        if (member && c && !state.userCommunities.some(u => u.id === communityId)) {
          state.userCommunities.push(c)
        }
      })

      // ---------- LEAVE ----------
      .addCase(leaveCommunity.fulfilled, (state, action) => {
        const { communityId, member, memberCount } = action.payload

        if (state.selectedCommunity?.id === communityId) {
          state.selectedCommunity.member = member
          state.selectedCommunity.memberCount = memberCount
        }

        const c = state.communities.find(c => c.id === communityId)
        if (c) {
          c.member = member
          c.memberCount = memberCount
        }

        state.userCommunities = state.userCommunities.filter(
          c => c.id !== communityId
        )
      })

      // ---------- CREATE ----------
      .addCase(createCommunity.fulfilled, (state, action) => {
        state.communities.unshift(action.payload)
      })
  },
})

export const { clearCurrentCommunity } = communitySlice.actions
export default communitySlice.reducer
