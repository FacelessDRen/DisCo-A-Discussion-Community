import React from 'react'
import { Card, Button, Form, InputGroup,Badge } from 'react-bootstrap'

const FeedHeader = ({ user, filters, onFilterChange, onRefresh, onCreatePost, loading }) => {
  const feedTypes = [
    { id: 'for-you', label: 'For You', icon: 'bi-person', description: 'Personalized feed based on your interests' },
    { id: 'following', label: 'Following', icon: 'bi-people', description: 'Posts from users and communities you follow' },
    { id: 'popular', label: 'Popular', icon: 'bi-fire', description: 'Trending posts across the platform' },
    { id: 'new', label: 'New', icon: 'bi-clock', description: 'Latest posts from all communities' },
    { id: 'top', label: 'Top', icon: 'bi-trophy', description: 'Highest voted posts' },
  ]

//   const handleSearch = (e) => {
//     e.preventDefault()
//     if (filters.searchQuery.trim()) {
//       onFilterChange('searchQuery', filters.searchQuery)
//     }
//   }

  return (
    <Card className="mb-4 border-0 shadow-sm feed-header">
      <Card.Body className="p-4">
        {/* Welcome Message 
        <div className="d-flex justify-content-between align-items-start mb-4">
          <div>
            <h1 className="fw-bold mb-2">
              {user ? `Welcome back, ${user.displayName || user.username}` : 'Community Feed'}
            </h1>
            <p className="text-muted mb-0">
              {feedTypes.find(f => f.id === filters.feedType)?.description || 'Discover and engage with content from communities you love'}
            </p>
          </div>
          <div className="d-flex gap-2">
            <Button 
              variant="outline-secondary" 
              onClick={onRefresh}
              disabled={loading}
              className="rounded-circle"
              size="sm"
              title="Refresh feed"
            >
              <i className="bi bi-arrow-clockwise"></i>
            </Button>
            <Button 
              variant="primary" 
              onClick={onCreatePost}
              className="px-3"
            >
              <i className="bi bi-plus-lg me-2"></i>
              Create Post
            </Button>
          </div>
        </div>
            */}
        {/* Search Bar 
        <div className="mb-4">
          <Form onSubmit={handleSearch}>
            <InputGroup className="shadow-sm">
              <InputGroup.Text className="bg-white border-end-0">
                <i className="bi bi-search text-muted"></i>
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search posts, communities, or users..."
                value={filters.searchQuery}
                onChange={(e) => onFilterChange('searchQuery', e.target.value)}
                className="border-start-0"
              />
              {filters.searchQuery && (
                <Button 
                  variant="outline-secondary"
                  onClick={() => onFilterChange('searchQuery', '')}
                  className="border-start-0"
                >
                  <i className="bi bi-x"></i>
                </Button>
              )}
              <Button 
                type="submit" 
                variant="primary"
                disabled={!filters.searchQuery.trim()}
              >
                Search
              </Button>
            </InputGroup>
          </Form>
        </div>
        */}

        {/* Feed Type Selector */}
        <div className="mb-4">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h5 className="mb-0 fw-bold">Browse Feed</h5>
            <div className="d-flex gap-2">
              {/* View Mode Toggle */}
              <div className="btn-group" role="group">
                <Button
                  variant={filters.viewMode === 'card' ? 'primary' : 'outline-secondary'}
                  size="sm"
                  onClick={() => onFilterChange('viewMode', 'card')}
                  title="Card View"
                >
                  <i className="bi bi-square"></i>
                </Button>
                <Button
                  variant={filters.viewMode === 'compact' ? 'primary' : 'outline-secondary'}
                  size="sm"
                  onClick={() => onFilterChange('viewMode', 'compact')}
                  title="Compact View"
                >
                  <i className="bi bi-list"></i>
                </Button>
              </div>
            </div>
          </div>
          
          <div className="d-flex flex-wrap gap-2">
            {feedTypes.map((feed) => (
              <Button
                key={feed.id}
                variant={filters.feedType === feed.id ? 'primary' : 'outline-primary'}
                onClick={() => onFilterChange('feedType', feed.id)}
                className="d-flex align-items-center px-3"
              >
                <i className={`bi ${feed.icon} me-2`}></i>
                {feed.label}
                {feed.id === 'for-you' && (
                  <Badge bg="light" text="dark" className="ms-2">
                    <i className="bi bi-star-fill text-warning"></i>
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  )
}

export default FeedHeader