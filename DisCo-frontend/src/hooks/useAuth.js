import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser } from '../store/slices/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated, loading, error } = useSelector(state => state.auth)

  useEffect(() => {
    if (!user && isAuthenticated) {
      dispatch(getCurrentUser())
    }
  }, [dispatch, user, isAuthenticated])

  const requireAuth = () => {
    if (!isAuthenticated && !loading) {
      navigate('/login')
      return false
    }
    return true
  }

  const requireGuest = () => {
    if (isAuthenticated && !loading) {
      navigate('/feed')
      return false
    }
    return true
  }

  return {
    user,
    isAuthenticated,
    loading,
    error,
    requireAuth,
    requireGuest,
  }
}