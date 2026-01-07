// // import React, { useState } from 'react'
// // import { useSelector, useDispatch } from 'react-redux'
// // import { addComment } from '../../store/slices/commentSlice'
// // import { Form, Button, Alert } from 'react-bootstrap'

// // const CommentForm = ({ postId, parentId = null, onSuccess }) => {
// //   const dispatch = useDispatch()
// //   const { user } = useSelector(state => state.auth)
// //   const [content, setContent] = useState('')
// //   const [loading, setLoading] = useState(false)
// //   const [error, setError] = useState('')
// //   const [expanded, setExpanded] = useState(false) // track if form is expanded

// //   const handleSubmit = async (e) => {
// //     e.preventDefault()
// //     if (!user) {
// //       setError('You must be logged in to comment')
// //       return
// //     }
// //     if (!content.trim()) {
// //       setError('Comment cannot be empty')
// //       return
// //     }

// //     setLoading(true)
// //     setError('')

// //     try {
// //       const newComment = await dispatch(addComment({ postId, content, parentId })).unwrap()
// //       setContent('')
// //       setExpanded(false)  // collapse form after success
// //       onSuccess?.(newComment)
// //     } catch (err) {
// //       setError(err?.message || err || 'Unknown error')
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   const handleKeyDown = (e) => {
// //     if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
// //       handleSubmit(e)
// //     }
// //   }

// //   // If not logged in, show login notice
// //   if (!user) {
// //     return (
// //       <div className="alert alert-info">
// //         <p className="mb-0">
// //           Please <a href="/login" className="alert-link">log in</a> to join the conversation.
// //         </p>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="mb-4">
// //       {!expanded ? (
// //         // 🔹 Collapsed view: "Join the conversation"
// //         <div
// //           className="p-3 border rounded text-muted"
// //           style={{ cursor: 'text' }}
// //           onClick={() => setExpanded(true)}
// //         >
// //           Join the conversation...
// //         </div>
// //       ) : (
// //         // 🔹 Expanded full comment form
// //         <div className="p-3 border rounded bg-light">
// //           <div className="d-flex align-items-start mb-2">
// //             <img
// //               src={user.avatar || 'https://via.placeholder.com/32'}
// //               alt={user.username}
// //               className="rounded-circle me-2"
// //               width="32"
// //               height="32"
// //               style={{ objectFit: 'cover' }}
// //             />
// //             <div className="flex-grow-1">
// //               <small className="text-muted">Commenting as u/{user.username}</small>
// //             </div>
// //           </div>

// //           {error && (
// //             <Alert variant="danger" dismissible onClose={() => setError('')}>
// //               {error}
// //             </Alert>
// //           )}

// //           <Form onSubmit={handleSubmit}>
// //             <Form.Group className="mb-2">
// //               <Form.Control
// //                 as="textarea"
// //                 value={content}
// //                 onChange={(e) => setContent(e.target.value)}
// //                 onKeyDown={handleKeyDown}
// //                 placeholder="What are your thoughts?"
// //                 rows={4}
// //                 disabled={loading}
// //                 style={{ resize: 'vertical' }}
// //               />
// //             </Form.Group>

// //             <div className="d-flex justify-content-end gap-2">
// //               <Button
// //                 variant="outline-secondary"
// //                 size="sm"
// //                 onClick={() => {
// //                   setExpanded(false) // collapse form
// //                   setContent('')
// //                   setError('')
// //                 }}
// //                 disabled={loading}
// //               >
// //                 Cancel
// //               </Button>
// //               <Button
// //                 type="submit"
// //                 variant="primary"
// //                 size="sm"
// //                 disabled={loading || !content.trim()}
// //               >
// //                 {loading ? (
// //                   <>
// //                     <span className="spinner-border spinner-border-sm me-2"></span>
// //                     Posting...
// //                   </>
// //                 ) : parentId ? 'Reply' : 'Comment'}
// //               </Button>
// //             </div>
// //           </Form>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // export default CommentForm

// import React, { useState } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { addComment } from '../../store/slices/commentSlice'
// import { Form, Button, Alert } from 'react-bootstrap'

// const CommentForm = ({ postId, parentId = null, onSuccess }) => {
//   const dispatch = useDispatch()
//   const { user } = useSelector(state => state.auth)
//   const [content, setContent] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const handleSubmit = async e => {
//     e.preventDefault()
//     if (!user) return setError('You must be logged in to comment')
//     if (!content.trim()) return setError('Comment cannot be empty')
//     setLoading(true)
//     setError('')
//     try {
//       const newComment = await dispatch(addComment({ postId, content, parentId })).unwrap()
//       setContent('')
//       onSuccess?.(newComment)
//     } catch (err) {
//       setError(err?.message || 'Unknown error')
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (!user) return <div className="alert alert-info">Please log in to comment</div>

//   return (
//     <Form onSubmit={handleSubmit} className="mt-2">
//       {error && <Alert variant="danger">{error}</Alert>}
//       <Form.Group className="mb-2">
//         <Form.Control
//           as="textarea"
//           rows={2}
//           value={content}
//           onChange={e => setContent(e.target.value)}
//           placeholder={parentId ? 'Write a reply...' : 'Write a comment...'}
//           disabled={loading}
//         />
//       </Form.Group>
//       <div className="d-flex gap-2 justify-content-end">
//         <Button variant="outline-secondary" size="sm" disabled={loading} onClick={() => setContent('')}>
//           Cancel
//         </Button>
//         <Button type="submit" size="sm" disabled={loading || !content.trim()}>
//           {loading ? 'Posting...' : parentId ? 'Reply' : 'Comment'}
//         </Button>
//       </div>
//     </Form>
//   )
// }

// export default CommentForm

import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addComment } from '../../store/slices/commentSlice'
import { Form, Button, Alert } from 'react-bootstrap'

const CommentForm = ({ postId, parentId = null, onSuccess }) => {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isExpanded, setIsExpanded] = useState(false);

  // If the API returns avatarUrl, we use it, otherwise fallback
  const avatarUrl = user?.avatarUrl ? `http://localhost:8080${user.avatarUrl}` : 'https://via.placeholder.com/32';

  const handleSubmit = async e => {
    e.preventDefault()
    if (!user) return setError('You must be logged in to comment')
    if (!content.trim()) return setError('Comment cannot be empty')
    
    setLoading(true)
    setError('')
    try {
      const newComment = await dispatch(addComment({ postId, content, parentId })).unwrap()
      setContent('')
      setIsExpanded(false)
      onSuccess?.(newComment)
    } catch (err) {
      setError(err?.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return (
    <div className="alert alert-light border text-center py-4 rounded-pill">
      <small className="text-muted">Please <a href="/login" className="fw-bold text-primary text-decoration-none">log in</a> to leave a comment</small>
    </div>
  )

  return (
    <div className={`comment-form-container mb-3 ${parentId ? 'mt-2' : 'mt-4'}`}>
      {!isExpanded && !parentId ? (
        <div 
          className="p-3 border rounded-pill bg-light text-muted" 
          style={{ cursor: 'text', fontSize: '0.9rem' }}
          onClick={() => setIsExpanded(true)}
        >
          Add a comment...
        </div>
      ) : (
        <div className="p-3 border rounded shadow-sm bg-white">
          <div className="d-flex align-items-center mb-2">
             <img
              src={avatarUrl}
              alt={user.username}
              className="rounded-circle me-2 border"
              width="24"
              height="24"
              style={{ objectFit: 'cover' }}
            />
            <small className="text-muted">Commenting as <span className="text-primary fw-bold">u/{user.username}</span></small>
          </div>

          {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Control
                as="textarea"
                rows={parentId ? 2 : 4}
                autoFocus={!!parentId}
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder={parentId ? 'What are your thoughts?' : 'Write a comment...'}
                className="border-0 bg-light shadow-none"
                style={{ resize: 'none', fontSize: '0.95rem' }}
                disabled={loading}
              />
            </Form.Group>
            
            <div className="d-flex gap-2 justify-content-end">
              <Button 
                variant="light" 
                size="sm" 
                className="rounded-pill px-3 fw-bold"
                disabled={loading} 
                onClick={() => {
                   setContent('');
                   setIsExpanded(false);
                }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="primary" 
                size="sm" 
                className="rounded-pill px-3 fw-bold"
                disabled={loading || !content.trim()}
              >
                {loading ? 'Posting...' : parentId ? 'Reply' : 'Comment'}
              </Button>
            </div>
          </Form>
        </div>
      )}
    </div>
  )
}

export default CommentForm