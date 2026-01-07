// import React, { useEffect, useState, useRef, useCallback } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { fetchComments } from '../../store/slices/commentSlice'
// import Comment from './Comment'
// import { Spinner, Alert, Form , Collapse } from 'react-bootstrap'

// const PAGE_SIZE = 10 // Number of top-level comments per page

// const CommentList = ({ postId }) => {
//   const dispatch = useDispatch()
//   const { comments, loading, error } = useSelector(state => state.comments)
//   const [sortBy, setSortBy] = useState('best')
//   const [page, setPage] = useState(1)

//   const postComments = Array.isArray(comments[postId]) ? comments[postId] : []

//   const displayedComments = postComments.slice(0, page * PAGE_SIZE)
//   const hasMore = postComments.length > page * PAGE_SIZE

//   // Fetch comments initially or when sort changes
//   useEffect(() => {
//     if (postId) {
//       setPage(1)
//       dispatch(fetchComments({ postId, params: { sort: sortBy } }))
//     }
//   }, [dispatch, postId, sortBy])

//   const handleSortChange = (sortType) => setSortBy(sortType)

//   // Infinite scroll: load more when user reaches near bottom
//   const observer = useRef()
//   const lastCommentRef = useCallback(
//     node => {
//       if (loading) return
//       if (observer.current) observer.current.disconnect()
//       observer.current = new IntersectionObserver(entries => {
//         if (entries[0].isIntersecting && hasMore) {
//           setPage(prev => prev + 1)
//         }
//       })
//       if (node) observer.current.observe(node)
//     },
//     [loading, hasMore]
//   )

//   if (loading && postComments.length === 0) {
//     return (
//       <div className="text-center py-4">
//         <Spinner animation="border" size="sm" />
//         <p className="mt-2 text-muted">Loading comments...</p>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <Alert variant="danger">
//         <Alert.Heading>Error loading comments</Alert.Heading>
//         <p>{error.message || 'Failed to load comments. Please try again.'}</p>
//       </Alert>
//     )
//   }

//   if (postComments.length === 0) {
//     return (
//       <div className="text-center py-4">
//         <i className="bi bi-chat-text display-4 text-muted mb-3"></i>
//         <h5>No comments yet</h5>
//         <p className="text-muted">Be the first to share your thoughts!</p>
//       </div>
//     )
//   }

//   return (
//     <div className="comment-list">
//       {/* Sort Controls */}
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h6 className="mb-0">{postComments.length} Comment{postComments.length !== 1 ? 's' : ''}</h6>
//         <Form.Select
//           size="sm"
//           value={sortBy}
//           onChange={(e) => handleSortChange(e.target.value)}
//           style={{ width: 'auto' }}
//         >
//           <option value="best">Best</option>
//           <option value="new">New</option>
//           <option value="top">Top</option>
//           <option value="controversial">Controversial</option>
//           <option value="old">Old</option>
//         </Form.Select>
//       </div>

//       {/* Render comments */}
//       {displayedComments.map((comment, index) => {
//         // Attach ref to last comment for infinite scroll
//         if (index === displayedComments.length - 1) {
//           return <Comment key={comment.id} comment={comment} postId={postId} ref={lastCommentRef} />
//         }
//         return <Comment key={comment.id} comment={comment} postId={postId} />
//       })}

//       {loading && postComments.length > 0 && (
//         <div className="text-center mt-2">
//           <Spinner animation="border" size="sm" />
//         </div>
//       )}
//     </div>
//   )
// }

// export default CommentList

// import React, { useEffect, useState, useRef, useCallback } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { fetchComments } from '../../store/slices/commentSlice'
// import Comment from './Comment'
// import { Spinner, Alert, Form } from 'react-bootstrap'

// const PAGE_SIZE = 10

// const CommentList = ({ postId }) => {
//   const dispatch = useDispatch()
//   const { comments, loading, error } = useSelector(state => state.comments)
//   const [sortBy, setSortBy] = useState('best')
//   const [page, setPage] = useState(1)

//   const postComments = Array.isArray(comments[postId]) ? comments[postId] : []
//   const displayedComments = postComments.slice(0, page * PAGE_SIZE)
//   const hasMore = postComments.length > page * PAGE_SIZE

//   useEffect(() => {
//     if (postId) {
//       setPage(1)
//       dispatch(fetchComments({ postId, params: { sort: sortBy } }))
//     }
//   }, [dispatch, postId, sortBy])

//   const observer = useRef()
//   const lastCommentRef = useCallback(
//     node => {
//       if (loading) return
//       if (observer.current) observer.current.disconnect()
//       observer.current = new IntersectionObserver(entries => {
//         if (entries[0].isIntersecting && hasMore) setPage(prev => prev + 1)
//       })
//       if (node) observer.current.observe(node)
//     },
//     [loading, hasMore]
//   )

//   if (loading && postComments.length === 0)
//     return <div className="text-center py-4"><Spinner animation="border" size="sm" /><p className="mt-2 text-muted">Loading comments...</p></div>

//   if (error)
//     return <Alert variant="danger"><p>{error.message || 'Failed to load comments'}</p></Alert>

//   if (postComments.length === 0)
//     return <div className="text-center py-4"><h5>No comments yet</h5></div>

//   return (
//     <div className="comment-list">
//       <div className="d-flex justify-content-between mb-3">
//         <h6>{postComments.length} Comment{postComments.length !== 1 ? 's' : ''}</h6>
//         <Form.Select size="sm" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 'auto' }}>
//           <option value="best">Best</option>
//           <option value="new">New</option>
//           <option value="top">Top</option>
//           <option value="controversial">Controversial</option>
//           <option value="old">Old</option>
//         </Form.Select>
//       </div>

//       {displayedComments.map((comment, index) => {
//         const isLast = index === displayedComments.length - 1
//         return <Comment key={comment.id} comment={comment} postId={postId} ref={isLast ? lastCommentRef : null} />
//       })}

//       {loading && postComments.length > 0 && <div className="text-center mt-2"><Spinner animation="border" size="sm" /></div>}
//     </div>
//   )
// }

// export default CommentList

import React, { useEffect, useState, useRef, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchComments } from '../../store/slices/commentSlice'
import Comment from './Comment'
import { Spinner, Alert, Form } from 'react-bootstrap'
import { MessageSquare } from 'lucide-react' // If you have lucide-react installed

const PAGE_SIZE = 10

const CommentList = ({ postId }) => {
  const dispatch = useDispatch()
  const { comments, loading, error } = useSelector(state => state.comments)
  const [sortBy, setSortBy] = useState('best')
  const [page, setPage] = useState(1)

  const postComments = Array.isArray(comments[postId]) ? comments[postId] : []
  const displayedComments = postComments.slice(0, page * PAGE_SIZE)
  const hasMore = postComments.length > page * PAGE_SIZE

  useEffect(() => {
    if (postId) {
      setPage(1)
      dispatch(fetchComments({ postId, params: { sort: sortBy } }))
    }
  }, [dispatch, postId, sortBy])

  const observer = useRef()
  const lastCommentRef = useCallback(
    node => {
      if (loading) return
      if (observer.current) observer.current.disconnect()
      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && hasMore) setPage(prev => prev + 1)
      })
      if (node) observer.current.observe(node)
    },
    [loading, hasMore]
  )

  if (loading && postComments.length === 0)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" size="sm" />
        <p className="mt-2 text-muted small fw-bold">Loading comments...</p>
      </div>
    )

  if (error)
    return <Alert variant="danger" className="mt-3"><p className="mb-0 small">{error.message || 'Failed to load comments'}</p></Alert>

  if (postComments.length === 0)
    return (
      <div className="text-center py-5 border-top mt-4">
        <MessageSquare size={40} className="text-light mb-2" />
        <h6 className="text-muted">No comments yet</h6>
        <p className="text-muted small">Be the first to share what you think!</p>
      </div>
    )

  return (
    <div className="comment-list mt-4">
      {/* Header & Filter */}
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h6 className="mb-0 fw-bold">
          {postComments.length} {postComments.length === 1 ? 'Comment' : 'Comments'}
        </h6>
        <div className="d-flex align-items-center gap-2">
          <small className="text-muted fw-bold">Sort By:</small>
          <Form.Select 
            size="sm" 
            value={sortBy} 
            onChange={e => setSortBy(e.target.value)} 
            className="border-0 bg-transparent fw-bold text-primary shadow-none"
            style={{ width: 'auto', cursor: 'pointer' }}
          >
            <option value="best">Best</option>
            <option value="new">New</option>
            <option value="top">Top</option>
            <option value="controversial">Controversial</option>
            <option value="old">Old</option>
          </Form.Select>
        </div>
      </div>

      {/* Comment Threads */}
      <div className="comment-threads">
        {displayedComments.map((comment, index) => {
          const isLast = index === displayedComments.length - 1
          return (
            <div key={comment.id} className="mb-3">
              <Comment 
                comment={comment} 
                postId={postId} 
                ref={isLast ? lastCommentRef : null} 
              />
            </div>
          )
        })}
      </div>

      {loading && postComments.length > 0 && (
        <div className="text-center py-3">
          <Spinner animation="border" size="sm" variant="secondary" />
        </div>
      )}
    </div>
  )
}

export default CommentList
