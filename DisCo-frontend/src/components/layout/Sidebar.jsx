import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchCommunities } from '../../store/slices/communitySlice'
import { 
  Card, 
  Button, 
  ListGroup, 
  Badge, 
  Collapse,
  Spinner
} from 'react-bootstrap'
import { 
  TrendingUp, 
  ChevronUp, 
  ChevronDown,
  Plus
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const { communities, trendingCommunities, loading } = useSelector(state => state.communities)

  const [expanded, setExpanded] = useState({
    communities: true,
    feed: true,
    resources: false
  })

  const [popularPosts, setPopularPosts] = useState([
    { id: 1, title: 'Just finished my first React project!', subreddit: 'reactjs', upvotes: 2450, comments: 342 },
    { id: 2, title: 'What programming language should I learn in 2024?', subreddit: 'programming', upvotes: 1890, comments: 567 },
    { id: 3, title: 'My setup after 1 year of remote work', subreddit: 'battlestations', upvotes: 4320, comments: 231 },
  ])

  useEffect(() => {
    dispatch(fetchCommunities({ trending: true, limit: 10 }))
  }, [dispatch])

  const toggleSection = (section) => {
    setExpanded(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const feedTypes = [
    { id: 'home', label: 'Home', icon: '🏠', description: 'Your personal frontpage' },
    { id: 'popular', label: 'Popular', icon: '🔥', description: 'The best of Community' },
    { id: 'all', label: 'All', icon: '🌍', description: 'Everything on Community' },
  ]

  const userCommunities = [
    { name: 'programming', members: '3.2m' },
    { name: 'javascript', members: '1.8m' },
    { name: 'webdev', members: '1.2m' },
    { name: 'reactjs', members: '950k' },
  ]

  const resources = [
    { name: 'Community Rules', path: '/rules' },
    { name: 'Help Center', path: '/help' },
    { name: 'Safety Guidelines', path: '/safety' },
    { name: 'Contact Us', path: '/contact' },
  ]

  // Safe helpers
  const safeArray = (arr) => Array.isArray(arr) ? arr : []

  return (
    <aside className="sidebar d-none d-lg-block">
      {/* User Summary Card */}
      {user && (
        <Card className="mb-3 border-0 shadow-sm">
          <Card.Body className="p-3">
            
            <div className="d-grid gap-2">
              <Button 
                variant="brown" 
                size="sm"
                as={Link}
                to="/create-community"
              >
                <Plus size={16} className="me-1" /> Start a Community
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Feed Navigation */}
      <Card className="mb-3 border-0 shadow-sm">
        <Card.Header 
          className="bg-transparent border-0 py-2 px-3 d-flex justify-content-between align-items-center cursor-pointer"
          onClick={() => toggleSection('feed')}
        >
          <span className="fw-bold">FEEDS</span>
          <span className="text-muted">
            {expanded.feed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </Card.Header>
        <Collapse in={expanded.feed}>
          <div>
            <ListGroup variant="flush" className="border-0">
              {safeArray(feedTypes).map((feed) => (
                <ListGroup.Item 
                  key={feed.id}
                  action
                  as={Link}
                  //to={`/${feed.id === 'home' ? '' : feed.id}`}
                  to={`/feed`}
                  className={`border-0 py-2 px-3 d-flex align-items-center ${location.pathname === `/${feed.id === 'home' ? '' : feed.id}` ? 'active-feed' : ''}`}
                >
                  <span className="me-2">{feed.icon}</span>
                  <div className="flex-grow-1">
                    <div className="fw-medium">{feed.label}</div>
                    <small className="text-muted">{feed.description}</small>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </div>
        </Collapse>
      </Card>

      {/* Trending Communities */}
      <Card className="mb-3 border-0 shadow-sm">
        <Card.Header 
          className="bg-transparent border-0 py-2 px-3 d-flex justify-content-between align-items-center cursor-pointer"
          onClick={() => toggleSection('communities')}
        >
          <span className="fw-bold">TRENDING COMMUNITIES</span>
          <span className="text-muted">
            {expanded.communities ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </Card.Header>
        <Collapse in={expanded.communities}>
          <div>
            <ListGroup variant="flush" className="border-0">
              {loading ? (
                <div className="text-center py-4">
                  <Spinner animation="border" size="sm" variant="brown" />
                </div>
              ) : (
                safeArray(trendingCommunities).length > 0
                  ? safeArray(trendingCommunities).slice(0, 8).map((community, index) => (
                      <ListGroup.Item 
                        key={community.id || index}
                        action
                        as={Link}
                        to={`/communities/${community.id}`}
                        className="border-0 py-2 px-3 d-flex align-items-center"
                      >
                        <span className="text-muted me-2" style={{ width: 20 }}>{index + 1}</span>
                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-2" 
                             style={{ width: 24, height: 24 }}>
                          {community.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-medium">r/{community.name}</div>
                          <small className="text-muted">
                            {(community.memberCount || (1000 + index * 100)).toLocaleString()} members
                          </small>
                        </div>
                        <Badge bg="light" text="dark" className="ms-2">
                          <TrendingUp size={12} className="me-1" />
                          {community.dailyGrowth || '1.2k'}
                        </Badge>
                      </ListGroup.Item>
                    ))
                  : safeArray(communities).slice(0, 8).map((community, index) => (
                      <ListGroup.Item 
                        key={community.id || index}
                        action
                        as={Link}
                        to={`/communities/${community.id}`}
                        className="border-0 py-2 px-3 d-flex align-items-center"
                      >
                        <span className="text-muted me-2" style={{ width: 20 }}>{index + 1}</span>
                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-2" 
                             style={{ width: 24, height: 24 }}>
                          {community.name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-medium">r/{community.name}</div>
                          {/* <small className="text-muted">
                            {(community.memberCount).toLocaleString()} members
                          </small> */}
                          <small className="text-muted">
  {Number(community.memberCount ?? (1000 + index * 100)).toLocaleString()} members
</small>

                        </div>
                        {/* <Badge bg="light" text="dark" className="ms-2">
                          <TrendingUp size={12} className="me-1" />
                          {community.dailyGrowth || '1.2k'}
                        </Badge> */}
                      </ListGroup.Item>
                    ))
              )}
              <ListGroup.Item 
                action
                as={Link}
                to="/communities"
                className="border-0 py-2 px-3 text-center text-brown fw-medium"
              >
                View All Communities →
              </ListGroup.Item>
            </ListGroup>
          </div>
        </Collapse>
      </Card>

      {/* Popular Posts Today */}
      <Card className="mb-3 border-0 shadow-sm">
        <Card.Header className="bg-transparent border-0 py-2 px-3">
          <span className="fw-bold">POPULAR POSTS TODAY</span>
        </Card.Header>
        <ListGroup variant="flush" className="border-0">
          {safeArray(popularPosts).map((post) => (
            <ListGroup.Item key={post.id} className="border-0 py-2 px-3">
              <div className="small fw-medium mb-1">{post.title}</div>
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">r/{post.subreddit}</small>
                <div className="d-flex gap-2">
                  <Badge bg="light" text="dark" className="px-2">
                    ▲ {post.upvotes.toLocaleString()}
                  </Badge>
                  <Badge bg="light" text="dark" className="px-2">
                    💬 {post.comments.toLocaleString()}
                  </Badge>
                </div>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card>

      {/* User's Communities */}
      {user && (
        <Card className="mb-3 border-0 shadow-sm">
          <Card.Header className="bg-transparent border-0 py-2 px-3 d-flex justify-content-between align-items-center">
            <span className="fw-bold">YOUR COMMUNITIES</span>
            <Button variant="link" size="sm" className="p-0 text-brown" as={Link} to="/communities/subscribed">
              Edit
            </Button>
          </Card.Header>
          <ListGroup variant="flush" className="border-0">
            {safeArray(userCommunities).map((community) => (
              <ListGroup.Item 
                key={community.name}
                action
                as={Link}
                to={`/r/${community.name}`}
                className="border-0 py-2 px-3 d-flex align-items-center"
              >
                <div className="rounded-circle bg-light-brown d-flex align-items-center justify-content-center me-2" 
                     style={{ width: 24, height: 24 }}>
                  {community.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-grow-1">
                  r/{community.name}
                </div>
                <Badge bg="light" text="dark" className="ms-2">
                  {community.members}
                </Badge>
              </ListGroup.Item>
            ))}
            <ListGroup.Item 
              action
              as={Link}
              to="/communities"
              className="border-0 py-2 px-3 d-flex align-items-center text-brown"
            >
              <div className="rounded-circle bg-light-brown d-flex align-items-center justify-content-center me-2" 
                   style={{ width: 24, height: 24 }}>
                <Plus size={14} />
              </div>
              Create Community
            </ListGroup.Item>
          </ListGroup>
        </Card>
      )}

      {/* Resources */}
      <Card className="border-0 shadow-sm">
        <Card.Header 
          className="bg-transparent border-0 py-2 px-3 d-flex justify-content-between align-items-center cursor-pointer"
          onClick={() => toggleSection('resources')}
        >
          <span className="fw-bold">RESOURCES</span>
          <span className="text-muted">
            {expanded.resources ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        </Card.Header>
        <Collapse in={expanded.resources}>
          <div>
            <ListGroup variant="flush" className="border-0">
              {safeArray(resources).map((resource) => (
                <ListGroup.Item 
                  key={resource.name}
                  action
                  as={Link}
                  to={resource.path}
                  className="border-0 py-2 px-3"
                >
                  {resource.name}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </div>
        </Collapse>
        
        {/* Footer */}
        <div className="px-3 py-2 bg-light-brown rounded-bottom">
          <div className="small text-muted mb-2">
            <div className="d-flex justify-content-between">
              <span>© 2024 Community</span>
              <span>v2.1</span>
            </div>
            <div className="mt-2">
              <a href="#" className="text-muted me-3">Privacy Policy</a>
              <a href="#" className="text-muted me-3">Content Policy</a>
              <a href="#" className="text-muted">User Agreement</a>
            </div>
          </div>
        </div>
      </Card>

      <style jsx="true">{`
        .sidebar { width: 312px; position: sticky; top: 72px; height: calc(100vh - 72px); overflow-y: auto; padding: 16px; background: #f7f9fa; }
        .cursor-pointer { cursor: pointer; }
        .active-feed { background-color: rgba(139, 69, 19, 0.08) !important; border-left: 3px solid #8B4513 !important; color: #8B4513 !important; }
        .list-group-item:hover { background-color: rgba(139, 69, 19, 0.04) !important; }
        .bg-light-brown { background-color: rgba(139, 69, 19, 0.05) !important; }
        .border-brown { border-color: #8B4513 !important; }
        .text-brown { color: #8B4513 !important; }
        .btn-brown { background-color: #8B4513; border-color: #8B4513; color: white; }
        .btn-brown:hover { background-color: #A0522D; border-color: #A0522D; }
        .btn-outline-brown { color: #8B4513; border-color: #8B4513; }
        .btn-outline-brown:hover { background-color: #8B4513; color: white; }
        .sidebar::-webkit-scrollbar { width: 8px; }
        .sidebar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
        .sidebar::-webkit-scrollbar-thumb { background: #d1d1d1; border-radius: 4px; }
        .sidebar::-webkit-scrollbar-thumb:hover { background: #b1b1b1; }
      `}</style>
    </aside>
  )
}

export default Sidebar
