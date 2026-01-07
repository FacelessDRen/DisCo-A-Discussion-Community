import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchCommunities } from '../../store/slices/communitySlice'
import CommunityCard from './CommunityCard'
import {
  Row,
  Col,
  Spinner,
  Alert,
  Form,
  InputGroup,
  Button
} from 'react-bootstrap'

const PRIMARY = '#8B4513'

const CommunityList = ({ limit = null, filter = null }) => {
  const dispatch = useDispatch()
  const { communities, loading, error } = useSelector(state => state.communities)

  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('members')

  useEffect(() => {
    const params = {}
    if (filter === 'trending') params.trending = true
    if (filter === 'new') params.new = true
    if (filter === 'popular') params.popular = true

    dispatch(fetchCommunities(params))
  }, [dispatch, filter])

  const sortCommunities = (list) => {
    const sorted = [...list]
    switch (sortBy) {
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name))
      case 'activity':
        return sorted.sort((a, b) => (b.activityScore || 0) - (a.activityScore || 0))
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      default:
        return sorted.sort((a, b) => (b.memberCount || 0) - (a.memberCount || 0))
    }
  }

  const filtered = sortCommunities(
    communities.filter(c => {
      if (!searchQuery) return true
      const q = searchQuery.toLowerCase()
      return (
        c.name.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.tags?.some(t => t.toLowerCase().includes(q))
      )
    })
  ).slice(0, limit || communities.length)

  /* ------------------ STATES ------------------ */

  if (loading && communities.length === 0) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" style={{ color: PRIMARY }} />
        <p className="mt-2 text-muted">Loading communities...</p>
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="danger">
        <Alert.Heading>Error</Alert.Heading>
        <p>{error.message || 'Failed to load communities'}</p>
      </Alert>
    )
  }

  /* ------------------ UI ------------------ */

  return (
    <div className="community-list">

      {/* 🔍 Search & Sort */}
      <div
        className="mb-4 p-3 rounded"
        style={{
          background: '#fff',
          border: '1px solid #eee',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
        }}
      >
        <Row className="g-3 align-items-center">
          <Col md={8}>
            <InputGroup>
              <InputGroup.Text
                style={{
                  background: '#f8f9fa',
                  borderRight: 'none'
                }}
              >
                <i className="bi bi-search text-muted"></i>
              </InputGroup.Text>

              <Form.Control
                type="search"
                placeholder="Search communities"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ borderLeft: 'none' }}
              />

              {searchQuery && (
                <Button
                  variant="light"
                  onClick={() => setSearchQuery('')}
                >
                  <i className="bi bi-x"></i>
                </Button>
              )}
            </InputGroup>
          </Col>

          <Col md={4}>
            <Form.Select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                borderColor: PRIMARY
              }}
            >
              <option value="members">🔥 Most Members</option>
              <option value="activity">⚡ Most Active</option>
              <option value="newest">🆕 Newest</option>
              <option value="name">🔤 Name (A–Z)</option>
            </Form.Select>
          </Col>
        </Row>
      </div>

      {/* 📭 Empty State */}
      {filtered.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-people-fill display-4 text-muted"></i>
          <h5 className="mt-3">No communities found</h5>
          <p className="text-muted">
            {searchQuery
              ? `No result for "${searchQuery}"`
              : 'Communities will appear here'}
          </p>
          {searchQuery && (
            <Button
              variant="outline"
              style={{ borderColor: PRIMARY, color: PRIMARY }}
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </Button>
          )}
        </div>
      ) : (
        <Row className="g-4">
          {filtered.map(c => (
            <Col key={c.id} xs={12} md={6} lg={4} xl={3}>
              <CommunityCard community={c} />
            </Col>
          ))}
        </Row>
      )}

      {/* ⏳ Load More */}
      {loading && communities.length > 0 && (
        <div className="text-center mt-4">
          <Spinner animation="border" size="sm" style={{ color: PRIMARY }} />
          <span className="ms-2 text-muted">Loading more...</span>
        </div>
      )}
    </div>
  )
}

export default CommunityList
