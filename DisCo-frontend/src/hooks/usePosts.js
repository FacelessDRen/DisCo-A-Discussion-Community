import { useEffect, useState, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPosts, clearPosts, votePost} from '../store/slices/postSlice'

export const usePosts = (initialOptions = {}) => {
  const dispatch = useDispatch()
  const { posts,loading, error, pagination } = useSelector(state => state.posts)

  const [params, setParams] = useState({
    page: 0,
    size: 20,
    sort: 'createdAt,desc',
    ...initialOptions
  })

  // Load posts based on params
  const loadPosts = useCallback(() => {
    dispatch(fetchPosts(params))
  }, [dispatch, params])

  const loadMore = () => {
    if (pagination.hasNext && !loading) {
      setParams(prev => ({ ...prev, page: prev.page + 1 }))
    }
  }

  const refreshPosts = () => {
    dispatch(clearPosts())
    //setParams(prev => ({ ...prev, page: 0 }))
    loadPosts();
  }

  const filterPosts = useCallback((newParams) => {
    dispatch(clearPosts())
    setParams(prev => ({ ...prev, ...newParams, page: 0 }))
  }, [dispatch])

  const handleVote = async (postId, voteValue) => {
    try {
      await dispatch(votePost({ id: postId, vote: voteValue })).unwrap();
    } catch (err) {
      console.error('Vote failed', err);
      alert(err.message || 'Vote failed');
    }
  };

  // const setPosts = useCallback((newPosts) => {
  //   dispatch(setPostsAction(newPosts))
  // }, [dispatch])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  return {
    posts :  Array.isArray(posts) ? posts : [],
    loading,
    error,
    pagination,
    params,
    loadMore,
    refreshPosts,
    filterPosts,
    handleVote,
    hasMore: pagination.hasNext,
    isEmpty: Array.isArray(posts) && posts.length === 0 && !loading,
  }
}

