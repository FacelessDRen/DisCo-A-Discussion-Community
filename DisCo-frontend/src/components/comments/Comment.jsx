// import React, { useState, useRef, forwardRef } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { voteComment } from '../../store/slices/commentSlice'
// import { Link } from 'react-router-dom'
// import { Card, Button, Collapse } from 'react-bootstrap'
// import VoteButtons from '../common/VoteButtons'
// import CommentForm from './CommentForm'

// const MAX_DEPTH = 8
// const MAX_PREVIEW_LENGTH = 300

// const Comment = forwardRef(({ comment, postId, depth = 0 }, ref) => {
//   const dispatch = useDispatch()
//   const { user } = useSelector(state => state.auth)

//   const [showReplyForm, setShowReplyForm] = useState(false)
//   const [showFullComment, setShowFullComment] = useState(false)
//   const [showReplies, setShowReplies] = useState(true)

//   const replyCount = comment.replies?.length || 0

//   const isMaxDepth = depth >= MAX_DEPTH
//   const needsTruncation = comment.content.length > MAX_PREVIEW_LENGTH

//   const handleToggleReplyForm = () => setShowReplyForm(!showReplyForm)

//   return (
//     <div className="comment-wrapper" ref={ref} style={{ marginBottom: '12px' }}>
//       {/* COMMENT CARD */}
//       <Card
//         className={`comment-card ${depth > 0 ? 'reply' : ''}`}
//         data-depth={depth}
//         style={{ marginLeft: depth * 16, border: 'none', boxShadow: 'none', padding: '8px 0' }}
//       >
//         <div className="d-flex">
//           {/* Vote Column */}
//           <div className="vote-column me-2">
//             <VoteButtons
//               votes={comment.votes}
//               userVote={comment.userVote}
//               onUpvote={() => user && dispatch(voteComment({ commentId: comment.id, vote: 1 }))}
//               onDownvote={() => user && dispatch(voteComment({ commentId: comment.id, vote: -1 }))}
//               compact
//             />
//           </div>

//           {/* Comment Body */}
//           <div className="flex-grow-1">
//             {/* Header */}
//             <div className="comment-header mb-1">
//               <Link to={`/profile/${comment.user.id}`} className="username">
//                 u/{comment.user.username}
//               </Link>
//               <span className="date ms-2 text-muted" style={{ fontSize: '0.8rem' }}>
//                 {new Date(comment.createdAt).toLocaleDateString()}
//               </span>
//             </div>

//             {/* Comment Content */}
//             <p className={`comment-content ${needsTruncation && !showFullComment ? 'text-truncate-3' : ''}`}>
//               {comment.content}
//             </p>

//             {needsTruncation && (
//               <Button
//                 variant="link"
//                 size="sm"
//                 className="p-0"
//                 onClick={() => setShowFullComment(!showFullComment)}
//               >
//                 {showFullComment ? 'Show less' : 'Show more'}
//               </Button>
//             )}

//             {/* Action Buttons */}
//             <div className="d-flex gap-3 mt-1">
//               {!isMaxDepth && (
//                 <Button
//                   variant="link"
//                   size="sm"
//                   className="p-0"
//                   onClick={handleToggleReplyForm}
//                 >
//                   Reply
//                 </Button>
//               )}
//               {replyCount > 0 && (
//                 <Button
//                   variant="link"
//                   size="sm"
//                   className="p-0"
//                   onClick={() => setShowReplies(!showReplies)}
//                 >
//                   {showReplies
//                     ? `Hide ${replyCount} repl${replyCount > 1 ? 'ies' : 'y'}`
//                     : `Show ${replyCount} repl${replyCount > 1 ? 'ies' : 'y'}`
//                   }
//                 </Button>
//               )}
//             </div>

//             {/* Reply Form */}
//             {showReplyForm && !isMaxDepth && (
//               <div className="mt-2">
//                 <CommentForm
//                   postId={postId}
//                   parentId={comment.id}
//                   onSuccess={() => setShowReplyForm(false)}
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </Card>

//       {/* Replies */}
//       {replyCount > 0 && (
//         <Collapse in={showReplies}>
//           <div className="replies mt-2">
//             {comment.replies.map((reply) => (
//               <Comment
//                 key={reply.id}
//                 comment={reply}
//                 postId={postId}
//                 depth={depth + 1}
//               />
//             ))}
//           </div>
//         </Collapse>
//       )}
//     </div>
//   )
// })

// export default Comment

import React, { useState, forwardRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { voteComment } from '../../store/slices/commentSlice'
import { Link } from 'react-router-dom'
import { Card, Button, Collapse } from 'react-bootstrap'
import VoteButtons from '../common/VoteButtons'
import CommentForm from './CommentForm'
import {
  MessageSquare,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

const MAX_DEPTH = 8
const MAX_PREVIEW_LENGTH = 300

const Comment = forwardRef(({ comment, postId, depth = 0 }, ref) => {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

  const [showReplyForm, setShowReplyForm] = useState(false)
  const [showReplies, setShowReplies] = useState(true)
  const [showFullComment, setShowFullComment] = useState(false)

  const replies = comment.replies || []
  const replyCount = replies.length
  const isMaxDepth = depth >= MAX_DEPTH
  const needsTruncation = comment.content.length > MAX_PREVIEW_LENGTH

  return (
    <div ref={ref} style={{ marginBottom: 12 }}>
      <Card
        style={{
          marginLeft: depth * 16,
          border: 'none',
          boxShadow: 'none',
          padding: '8px 0'
        }}
      >
        {/* HEADER */}
        <div className="mb-1">
          <Link to={`/profile/${comment.user.id}`} className="fw-semibold">
            u/{comment.user.username}
          </Link>
          <span className="ms-2 text-muted" style={{ fontSize: '0.8rem' }}>
            {new Date(comment.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* CONTENT */}
        <p className={needsTruncation && !showFullComment ? 'text-truncate-3' : ''}>
          {comment.content}
        </p>

        {needsTruncation && (
          <Button
            variant="link"
            size="sm"
            className="p-0"
            onClick={() => setShowFullComment(!showFullComment)}
          >
            {showFullComment ? 'Show less' : 'Show more'}
          </Button>
        )}

        {/* ACTION BAR (BOTTOM + HORIZONTAL) */}
        <div className="d-flex align-items-center gap-3 mt-2 text-muted">
          {/* VOTES */}
          <VoteButtons
            votes={comment.votes}
            userVote={comment.userVote}
            onUpvote={() => user && dispatch(voteComment({ commentId: comment.id, vote: 1 }))}
            onDownvote={() => user && dispatch(voteComment({ commentId: comment.id, vote: -1 }))}
            compact
            horizontal
          />

          {/* REPLY ICON */}
          {!isMaxDepth && (
            <Button
              variant="link"
              size="sm"
              className="p-0 d-flex align-items-center gap-1 text-muted"
              onClick={() => setShowReplyForm(!showReplyForm)}
            >
              <MessageSquare size={16} />
              <span>Reply</span>
            </Button>
          )}

          {/* TOGGLE REPLIES */}
          {replyCount > 0 && (
            <Button
              variant="link"
              size="sm"
              className="p-0 d-flex align-items-center gap-1 text-muted"
              onClick={() => setShowReplies(!showReplies)}
            >
              {showReplies ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              <span>{replyCount}</span>
            </Button>
          )}
        </div>

        {/* REPLY FORM */}
        {showReplyForm && !isMaxDepth && (
          <div className="mt-2">
            <CommentForm
              postId={postId}
              parentId={comment.id}
              onSuccess={() => setShowReplyForm(false)}
            />
          </div>
        )}
      </Card>

      {/* REPLIES */}
      {replyCount > 0 && (
        <Collapse in={showReplies}>
          <div className="mt-2">
            {replies.map(reply => (
              <Comment
                key={reply.id}
                comment={reply}
                postId={postId}
                depth={depth + 1}
              />
            ))}
          </div>
        </Collapse>
      )}
    </div>
  )
})

export default Comment
