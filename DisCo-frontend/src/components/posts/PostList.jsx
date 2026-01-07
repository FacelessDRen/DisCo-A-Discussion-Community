import React from 'react'
import PostCard from './PostCard'
import { Card, Button, Alert } from 'react-bootstrap'

const PostList = ({ posts, viewMode = 'card', loading = false, onLoadMore, hasMore = false }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-5">
        <Card className="border-0 shadow-sm">
          <Card.Body className="p-5">
            <i className="bi bi-inbox display-1 text-muted mb-4"></i>
            <h3 className="mb-3">No Posts Found</h3>
            <p className="text-muted mb-4">
              It looks like there are no posts to display right now.
              Be the first to create something amazing!
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="outline-primary" as="a" href="/create-post">
                <i className="bi bi-plus-lg me-2"></i>
                Create Your First Post
              </Button>
              <Button variant="primary" as="a" href="/explore">
                <i className="bi bi-compass me-2"></i>
                Explore Communities
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    )
  }

  return (
    <div className={`post-list ${viewMode === 'compact' ? 'post-list-compact' : 'post-list-standard'}`}>
      {posts.map((post, index) => (
        <div 
          key={post.id || index} 
          className={`post-item ${index < posts.length - 1 ? 'mb-4' : ''}`}
        >
          {/* Featured Post Badge */}
          {post.isFeatured && viewMode === 'card' && (
            <div className="featured-badge mb-3">
              <span className="badge bg-warning text-dark py-2 px-3 rounded-pill">
                <i className="bi bi-star-fill me-2"></i>
                Featured Post
              </span>
            </div>
          )}
          
          {/* Pinned Post Indicator */}
          {post.isPinned && viewMode === 'card' && (
            <div className="pinned-badge mb-3">
              <span className="badge bg-info text-white py-2 px-3 rounded-pill">
                <i className="bi bi-pin-angle-fill me-2"></i>
                Pinned in Community
              </span>
            </div>
          )}
          
          {/* <PostCard 
            post={post} 
            compact={viewMode === 'compact'}
          /> */}

          <PostCard 
            post={post} 
            compact={viewMode === 'compact'}
            currentUser={currentUser}
            handleVote={handleVote}
            onDelete={onDelete}
          />
          
          {/* Divider for compact view */}
          {viewMode === 'compact' && index < posts.length - 1 && (
            <hr className="my-2 opacity-25" />
          )}
        </div>
      ))}

      {/* Load More Button */}
      {hasMore && onLoadMore && (
        <div className="text-center mt-5">
          <Button 
            variant="outline-primary" 
            onClick={onLoadMore}
            disabled={loading}
            className="px-5 py-2"
            size="lg"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Loading More Posts...
              </>
            ) : (
              <>
                <i className="bi bi-arrow-down-circle me-2"></i>
                Load More Posts
              </>
            )}
          </Button>
        </div>
      )}

      {/* End of Feed Message */}
      {!hasMore && posts.length > 0 && (
        <div className="text-center mt-5">
          <Card className="border-0 bg-light">
            <Card.Body className="p-4">
              <i className="bi bi-check-circle display-4 text-success mb-3"></i>
              <h4 className="mb-3">You're All Caught Up!</h4>
              <p className="text-muted mb-4">
                You've reached the end of your feed for now.
                New posts will appear here as they're created.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button variant="outline-primary" as="a" href="/create-post">
                  <i className="bi bi-plus-lg me-2"></i>
                  Create New Post
                </Button>
                <Button variant="primary" as="a" href="/explore">
                  <i className="bi bi-compass me-2"></i>
                  Discover More
                </Button>
              </div>
            </Card.Body>
          </Card>
        </div>
      )}

      {/* Loading Skeleton Placeholder */}
      {loading && posts.length > 0 && (
        <div className="mt-4">
          <Card className="border-0">
            <Card.Body className="p-3">
              <div className="d-flex">
                <div className="placeholder-glow">
                  <span className="placeholder col-1 me-3" style={{ height: '60px' }}></span>
                </div>
                <div className="flex-grow-1">
                  <div className="placeholder-glow mb-2">
                    <span className="placeholder col-2 me-2"></span>
                    <span className="placeholder col-1"></span>
                  </div>
                  <div className="placeholder-glow mb-2">
                    <span className="placeholder col-6"></span>
                  </div>
                  <div className="placeholder-glow">
                    <span className="placeholder col-4"></span>
                    <span className="placeholder col-3 ms-2"></span>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  )
}

// Add custom styles
const listStyles = `
  .post-list-standard .post-item {
    animation: fadeInUp 0.3s ease;
  }
  
  .post-list-compact .post-item {
    animation: fadeIn 0.2s ease;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  .featured-badge, .pinned-badge {
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.8;
    }
    100% {
      opacity: 1;
    }
  }
`

// Inject styles
const listStyleSheet = document.createElement("style")
listStyleSheet.textContent = listStyles
document.head.appendChild(listStyleSheet)

export default PostList