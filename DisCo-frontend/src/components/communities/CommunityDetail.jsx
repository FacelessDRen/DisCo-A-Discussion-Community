import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCommunity } from '../../store/slices/communitySlice'
import communityService from '../../services/communityService'
import postService from '../../services/postService'
import CommunityHeader from './CommunityHeader'
import PostCard from '../../components/posts/PostCard'

const CommunityDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()

  const { selectedCommunity, loading } = useSelector(
    state => state.communities
  )

  const [posts, setPosts] = useState([])
  const [postsLoading, setPostsLoading] = useState(false)
  const [members, setMembers] = useState([])
  const [membersLoading, setMembersLoading] = useState(false)
  const [sort, setSort] = useState('hot')
  const [showMembers, setShowMembers] = useState(false)

  // Fetch community data
  useEffect(() => {
    dispatch(fetchCommunity(id))
  }, [dispatch, id])

  // Fetch posts when sort changes
  useEffect(() => {
  if (!id) return
  fetchPosts()
}, [id, sort])

  // Fetch members when component loads
  useEffect(() => {
    fetchMembers()
  }, [id])

  // Fetch posts
  const fetchPosts = async () => {
    try {
      setPostsLoading(true)
      const res = await postService.getCommunityPosts(id)
      setPosts(res)
    } catch {
      setPosts([])
    } finally {
      setPostsLoading(false)
    }
  }

  // Fetch members
  const fetchMembers = async () => {
    try {
      setMembersLoading(true)
      const res = await communityService.getMembers(id)
      setMembers(res)
    } catch {
      setMembers([])
    } finally {
      setMembersLoading(false)
    }
  }

  if (loading || !selectedCommunity) return <p>Loading...</p>

  return (
    <>
      <CommunityHeader community={selectedCommunity} />

      <div className="community-layout">
        {/* LEFT - POSTS */}
        <div className="community-feed">
          {/* SORT BAR */}
          <div className="sort-bar">
            {['hot', 'new', 'top'].map(type => (
              <button
                key={type}
                className={sort === type ? 'active' : ''}
                onClick={() => setSort(type)}
              >
                {type.toUpperCase()}
              </button>
            ))}
          </div>

          {/* POSTS LIST */}
          {postsLoading ? (
            <p className="text-muted">Loading posts...</p>
          ) : posts.length > 0 ? (
            posts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <p className="text-muted">No posts yet</p>
          )}
        </div>

        {/* RIGHT - SIDEBAR */}
        <div className="community-sidebar">
          <h6>About Community</h6>
          <p>{selectedCommunity.description}</p>

          <div className="sidebar-meta">
            <strong>{selectedCommunity.memberCount}</strong>
            <span>Members</span>
          </div>

          {/* See All Members Button */}
          {!showMembers && (
            <button
              className="see-members-btn"
              onClick={() => setShowMembers(true)}
            >
              See All Members
            </button>
          )}

          {/* Member List Card */}
            {showMembers && (
              <div className="member-card">
                <div className="member-card-header">
                  <h5>Community Members</h5>
                  <button
                    className="member-card-close"
                    onClick={() => setShowMembers(false)}
                  >
                    &times;
                  </button>
                </div>

                {membersLoading ? (
                  <p>Loading members...</p>
                ) : members.length > 0 ? (
                  <ul className="member-list">
                    {members.map(member => (
                      <li key={member.user.id}>u/{member.user.username}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No members yet.</p>
                )}
              </div>
            )}

        </div>
      </div>
    </>
  )
}

export default CommunityDetail

