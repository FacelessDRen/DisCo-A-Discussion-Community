import React, { useState } from 'react'
import { Container, Row, Col, Button, Card, Dropdown } from 'react-bootstrap'
import { usePosts } from '../hooks/usePosts'
import PostForm from '../components/posts/PostForm'
import { SkeletonLoader } from '../components/common/LoadingSpinner'
import { useAuth } from '../hooks/useAuth'
import { Plus, Flame, Clock, TrendingUp, Zap } from 'lucide-react'
import PostCard from '../components/posts/PostCard'
import { useDispatch } from 'react-redux'
import { votePost } from '../store/slices/postSlice'

const MAIN_COLOR = '#8B4513'

const Feed = () => {
  const { user } = useAuth()
  const dispatch = useDispatch()
  const { posts, loading, error, loadMore, hasMore, filterPosts, refreshPosts } = usePosts()
  const [showPostForm, setShowPostForm] = useState(false)
  const [sortBy, setSortBy] = useState('hot')
  const [timeFilter, setTimeFilter] = useState('today')

  const sortOptions = [
    { id: 'hot', label: 'Hot', icon: <Flame size={16} /> },
    { id: 'new', label: 'New', icon: <Clock size={16} /> },
    { id: 'top', label: 'Top', icon: <TrendingUp size={16} /> },
    { id: 'rising', label: 'Rising', icon: <Zap size={16} /> }
  ]

  const timeOptions = [
    { id: 'hour', label: 'Now' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
    { id: 'all', label: 'All Time' }
  ]

  const handleSortChange = (sortId) => {
    setSortBy(sortId)
    filterPosts({ sort: sortId, time: timeFilter })
  }

  const handleTimeChange = (timeId) => {
    setTimeFilter(timeId)
    if (['top', 'rising'].includes(sortBy)) {
      filterPosts({ sort: sortBy, time: timeId })
    }
  }

  // ✅ Updated handleVote using Redux thunk
  const handleVote = async (post, direction) => {
    try {
      // direction should be 1 for upvote, -1 for downvote
      await dispatch(votePost({ id: post.id, vote: direction })).unwrap()
      // Redux slice automatically updates the post in state
    } catch (err) {
      console.error("Vote failed", err)
      alert(err.message || "Vote failed")
    }
  }

  if (error) {
    return (
      <Container className="py-5">
        <Card className="border-0 shadow-sm">
          <Card.Body className="text-center py-5">
            <div className="display-1 text-brown mb-4">😕</div>
            <h3 className="mb-3">Unable to Load Feed</h3>
            <p className="text-muted mb-4">{error.message || 'There was an error loading posts.'}</p>
            <Button variant="brown" onClick={refreshPosts}>Try Again</Button>
          </Card.Body>
        </Card>
      </Container>
    )
  }

  return (
    <Container fluid className="py-3">
      <Row>
        <Col lg={7} xl={8} className="mx-auto">
          {/* Feed Header */}
          <Card className="border-0 shadow-sm mb-3">
            <Card.Body className="p-3 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                {sortOptions.map(sort => (
                  <Button
                    key={sort.id}
                    variant={sortBy === sort.id ? 'brown' : 'outline-light'}
                    size="sm"
                    className={`me-2 ${sortBy === sort.id ? '' : 'text-dark border'}`}
                    onClick={() => handleSortChange(sort.id)}
                  >
                    <span className="me-1">{sort.icon}</span>{sort.label}
                  </Button>
                ))}

                {['top', 'rising'].includes(sortBy) && (
                  <Dropdown className="ms-2">
                    <Dropdown.Toggle variant="outline-light" size="sm" className="text-dark border">
                      {timeOptions.find(t => t.id === timeFilter)?.label}
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      {timeOptions.map(t => (
                        <Dropdown.Item key={t.id} active={timeFilter === t.id} onClick={() => handleTimeChange(t.id)}>
                          {t.label}
                        </Dropdown.Item>
                      ))}
                    </Dropdown.Menu>
                  </Dropdown>
                )}
              </div>

              <Button variant="brown" size="sm" onClick={() => setShowPostForm(true)} className="d-flex align-items-center">
                <Plus size={16} className="me-1" /> Create Post
              </Button>
            </Card.Body>
          </Card>

          {showPostForm && (
            <PostForm 
              onClose={() => setShowPostForm(false)} 
              onSuccess={() => { setShowPostForm(false); refreshPosts() }} 
            />
          )}

          {/* Posts */}
          <div className="posts-container">
            {loading && posts.length === 0 && <SkeletonLoader count={5} />}

            {posts.map((post, index) => (
              <PostCard 
                key={post.id ?? index} 
                post={post} 
                handleVote={handleVote} 
                currentUser={user} 
              />
            ))}
          </div>

          {hasMore && (
            <div className="text-center my-4">
              <Button variant="outline-brown" onClick={loadMore} disabled={loading}>
                {loading ? 'Loading...' : 'Load More Posts'}
              </Button>
            </div>
          )}
        </Col>
      </Row>

      <style jsx="true">{`
        .post-card { transition: transform 0.2s, box-shadow 0.2s; }
        .post-card:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important; }
      `}</style>
    </Container>
  )
}

export default Feed
