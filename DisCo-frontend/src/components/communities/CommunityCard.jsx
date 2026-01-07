import React from 'react'
import { Card, Button, Badge } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

const PRIMARY = '#8B4513'

const CommunityCard = ({ community }) => {
  const navigate = useNavigate()

  return (
    <Card className="community-card h-100">
      <Card.Body className="d-flex flex-column">

        {/* Header */}
        <div className="d-flex align-items-center mb-2">
          <div
            className="community-avatar"
            style={{ backgroundColor: PRIMARY }}
          >
            {community.name?.charAt(0).toUpperCase()}
          </div>

          <div className="ms-3">
            <h6 className="mb-0 fw-bold text-truncate">
              r/{community.name}
            </h6>
            <small className="text-muted">
              {community.memberCount || 0} members
            </small>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted small flex-grow-1 mt-2 line-clamp-3">
          {community.description || 'No description provided.'}
        </p>

        {/* Tags */}
        {community.tags?.length > 0 && (
          <div className="mb-2">
            {community.tags.slice(0, 3).map((tag, i) => (
              <Badge
                key={i}
                pill
                bg="light"
                text="dark"
                className="me-1 mb-1 tag-badge"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Footer */}
        <Button
          variant="outline"
          className="mt-auto join-btn"
          onClick={() => navigate(`/communities/${community.id}`)}
        >
          View Community
        </Button>
      </Card.Body>
    </Card>
  )
}

export default CommunityCard
