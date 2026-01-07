import React from 'react'
import { Dropdown, Badge } from 'react-bootstrap'

const FeedFilters = ({ filters, onFilterChange, postsCount, user }) => {
  const sortOptions = [
    { id: 'hot', label: 'Hot', icon: 'bi-fire' },
    { id: 'new', label: 'New', icon: 'bi-clock' },
    { id: 'top', label: 'Top', icon: 'bi-trophy' },
    { id: 'rising', label: 'Rising', icon: 'bi-graph-up-arrow' },
    { id: 'controversial', label: 'Controversial', icon: 'bi-lightning-charge' },
  ]

  const timeFilters = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'year', label: 'This Year' },
    { id: 'all', label: 'All Time' }
  ]

  return (
    <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
      {/* Sort Options */}
      <div className="d-flex align-items-center">
        <small className="text-muted me-2">Sort by:</small>
        <Dropdown>
          <Dropdown.Toggle variant="outline-secondary" size="sm">
            <i className={`bi ${sortOptions.find(s => s.id === filters.sortBy)?.icon} me-2`}></i>
            {sortOptions.find(s => s.id === filters.sortBy)?.label}
          </Dropdown.Toggle>
          <Dropdown.Menu>
            {sortOptions.map((sort) => (
              <Dropdown.Item 
                key={sort.id}
                active={filters.sortBy === sort.id}
                onClick={() => onFilterChange('sortBy', sort.id)}
              >
                <i className={`bi ${sort.icon} me-2`}></i>
                {sort.label}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      </div>

      {/* Time Filter (for popular/top) */}
      {['popular', 'top'].includes(filters.feedType) && (
        <div className="d-flex align-items-center">
          <small className="text-muted me-2">Time:</small>
          <Dropdown>
            <Dropdown.Toggle variant="outline-secondary" size="sm">
              {timeFilters.find(t => t.id === filters.timeFilter)?.label}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {timeFilters.map((time) => (
                <Dropdown.Item 
                  key={time.id}
                  active={filters.timeFilter === time.id}
                  onClick={() => onFilterChange('timeFilter', time.id)}
                >
                  {time.label}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </div>
      )}

      {/* Stats Summary */}
      <div className="ms-auto d-none d-md-flex gap-3">
        <small className="text-muted">
          <i className="bi bi-eye me-1"></i>
          {postsCount} posts
        </small>
        {user && (
          <small className="text-muted">
            <i className="bi bi-person-check me-1"></i>
            Following {user.followingCount || 0}
          </small>
        )}
      </div>
    </div>
  )
}

export default FeedFilters