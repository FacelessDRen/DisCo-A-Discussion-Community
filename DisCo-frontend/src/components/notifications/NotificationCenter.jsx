import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  fetchNotifications, 
  markNotificationAsRead, 
  markAllAsRead 
} from '../../store/slices/notificationSlice'
import { Card, ListGroup, Badge, Button, Dropdown, Spinner } from 'react-bootstrap'

const NotificationCenter = () => {
  const dispatch = useDispatch()
  const { notifications, unreadCount, loading } = useSelector(state => state.notifications)
  const [showAll, setShowAll] = useState(false)
  
  useEffect(() => {
    dispatch(fetchNotifications())
  }, [dispatch])

  const handleMarkAsRead = (notificationId) => {
    dispatch(markNotificationAsRead(notificationId))
  }

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsRead())
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'comment':
        return 'bi-chat-text'
      case 'reply':
        return 'bi-reply'
      case 'upvote':
        return 'bi-hand-thumbs-up'
      case 'follow':
        return 'bi-person-plus'
      case 'payment':
        return 'bi-coin'
      case 'system':
        return 'bi-bell'
      default:
        return 'bi-bell'
    }
  }

  const getNotificationColor = (type) => {
    switch (type) {
      case 'comment':
        return 'text-primary'
      case 'reply':
        return 'text-info'
      case 'upvote':
        return 'text-success'
      case 'follow':
        return 'text-warning'
      case 'payment':
        return 'text-warning'
      case 'system':
        return 'text-secondary'
      default:
        return 'text-muted'
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const displayedNotifications = showAll ? notifications : notifications.slice(0, 5)

  return (
    <Card className="notification-center shadow">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-0">
            <i className="bi bi-bell me-2"></i>
            Notifications
            {unreadCount > 0 && (
              <Badge bg="danger" pill className="ms-2">
                {unreadCount}
              </Badge>
            )}
          </h5>
        </div>
        <div>
          {unreadCount > 0 && (
            <Button 
              variant="link" 
              size="sm" 
              onClick={handleMarkAllAsRead}
              className="text-decoration-none me-2"
            >
              Mark all read
            </Button>
          )}
          <Dropdown>
            <Dropdown.Toggle variant="link" size="sm" id="notification-filter">
              <i className="bi bi-filter"></i>
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={() => setShowAll(false)}>Recent</Dropdown.Item>
              <Dropdown.Item onClick={() => setShowAll(true)}>All</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item>Unread only</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </Card.Header>
      
      <Card.Body className="p-0" style={{ maxHeight: '400px', overflowY: 'auto' }}>
        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" size="sm" />
            <p className="mt-2 text-muted">Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-4">
            <i className="bi bi-bell-slash display-4 text-muted"></i>
            <p className="mt-2 text-muted">No notifications yet</p>
          </div>
        ) : (
          <ListGroup variant="flush">
            {displayedNotifications.map((notification) => (
              <ListGroup.Item 
                key={notification.id}
                className={`border-0 py-3 ${!notification.read ? 'bg-light' : ''}`}
                action
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="d-flex align-items-start">
                  <div className="flex-shrink-0 me-3">
                    <i className={`bi ${getNotificationIcon(notification.type)} fs-4 ${getNotificationColor(notification.type)}`}></i>
                  </div>
                  <div className="flex-grow-1">
                    <p className="mb-1">{notification.message}</p>
                    <small className="text-muted">
                      {formatTime(notification.timestamp)}
                      {!notification.read && (
                        <Badge bg="primary" pill className="ms-2">
                          New
                        </Badge>
                      )}
                    </small>
                  </div>
                  <div className="flex-shrink-0 ms-2">
                    <button
                      className="btn btn-sm btn-link text-muted"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMarkAsRead(notification.id)
                      }}
                      title="Mark as read"
                    >
                      <i className="bi bi-check-lg"></i>
                    </button>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card.Body>
      
      <Card.Footer className="text-center">
        {notifications.length > 5 && !showAll && (
          <Button 
            variant="link" 
            size="sm"
            onClick={() => setShowAll(true)}
          >
            Show all ({notifications.length})
          </Button>
        )}
        {showAll && (
          <Button 
            variant="link" 
            size="sm"
            onClick={() => setShowAll(false)}
          >
            Show less
          </Button>
        )}
      </Card.Footer>
    </Card>
  )
}

export default NotificationCenter