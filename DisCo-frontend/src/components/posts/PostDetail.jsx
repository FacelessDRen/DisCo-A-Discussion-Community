import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchPostById, votePost } from '../../store/slices/postSlice'
import { Container } from 'react-bootstrap'
import PostCard from '../posts/PostCard'
import CommentList from '../comments/CommentList'
import CommentForm from '../comments/CommentForm'

const PostDetail = () => {
  const { postId } = useParams()
  const dispatch = useDispatch()
  const { currentPost, loading } = useSelector(state => state.posts)
  const { user } = useSelector(state => state.auth)
  const [post, setPost] = useState(null)

  useEffect(() => {
    if (postId) dispatch(fetchPostById(postId))
  }, [dispatch, postId])

  useEffect(() => {
    if (currentPost) setPost(currentPost)
  }, [currentPost])

  const handleVote = (vote) => {
    if (!user) return alert('Please login to vote');

    setPost(prev => {
      let newVotes = prev.votes;
      let newUserVote = prev.userVote;

      if (prev.userVote === vote) {
        newVotes = prev.votes - 1;
        newUserVote = 0;
      } else if (prev.userVote === 0) {
        newVotes = prev.votes + vote;
        newUserVote = vote;
      } else {
        newVotes = prev.votes + 2 * vote;
        newUserVote = vote;
      }

      return {
        ...prev,
        votes: newVotes,
        userVote: newUserVote
      };
    });

    dispatch(votePost({ id: postId, vote }));
  };

  if (loading) return (
    <Container className="py-4 text-center">
      <div className="spinner-border text-primary"></div>
      <p className="mt-2">Loading post...</p>
    </Container>
  )

  if (!post) return (
    <Container className="py-4">
      <div className="alert alert-warning">Post not found</div>
    </Container>
  )

  return (
    <Container className="py-4">
      {/* Post */}
      <PostCard post={post} handleVote={handleVote} user={user} />

      {/* Comments Section */}
      <div className="mt-4">
        <CommentForm postId={postId} />
        <CommentList postId={postId} />
      </div>
    </Container>
  )
}

export default PostDetail