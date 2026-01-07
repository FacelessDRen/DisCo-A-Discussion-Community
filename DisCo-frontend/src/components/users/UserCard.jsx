import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { followUser, unfollowUser } from '../../store/slices/userSlice'
import { Card, Badge, Button, ProgressBar } from 'react-bootstrap'

const UserCard = ({ user, showStats = true, compact = false }) => {
  const dispatch = useDispatch()
  const { user: currentUser } = useSelector(state => state.auth)
  const [loading, setLoading] = useState(false)

  const isFollowing = user.isFollowing || false
  const isCurrentUser = currentUser?.id === user.id

  const handleFollowToggle = async () => {
    if (!currentUser || isCurrentUser) return

    setLoading(true)
    try {
      if (isFollowing) {
        await dispatch(unfollowUser(user.id)).unwrap()
      } else {
        await dispatch(followUser(user.id)).unwrap()
      }
    } catch (error) {
      console.error('Error toggling follow:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateLevelProgress = () => {
    const currentLevel = user.level || 1
    const currentXP = user.xp || 0
    const xpForNextLevel = (currentLevel * 1000) // Example: 1000 XP per level
    
    const progress = Math.min((currentXP / xpForNextLevel) * 100, 100)
    return {
      progress,
      xpForNextLevel,
      currentXP
    }
  }

  const levelProgress = calculateLevelProgress()

  if (compact) {
    return (
      <div className="user-card-compact d-flex align-items-center p-2 border rounded">
        <Link to={`/profile/${user.id}`} className="flex-shrink-0">
          {/* <img
            src={user.avatar || 'https://via.placeholder.com/40'}
            alt={user.username}
            className="rounded-circle"
            width="40"
            height="40"
            style={{ objectFit: 'cover' }}
          /> */}
          <img
  // 1. Change user.avatar to user.avatarUrl
  // 2. Prepend the API_BASE_URL
  src={user?.avatarUrl ? `http://localhost:8080${user.avatarUrl}` : 'https://via.placeholder.com/24'}
  alt={user.username}
  className="rounded-circle border"
  width={compact ? "40" : "80"}
  height={compact ? "40" : "80"}
  style={{ objectFit: 'cover' }}
  // 3. Add an error fallback in case the file doesn't exist on the server
  onError={(e) => { e.target.src = 'https://via.placeholder.com/80'; }}
/>
        </Link>
        
        <div className="flex-grow-1 ms-3">
          <Link to={`/profile/${user.id}`} className="text-decoration-none text-dark">
            <div className="fw-bold">u/{user.username}</div>
          </Link>
          <div className="d-flex align-items-center">
            <Badge bg="warning" className="me-2">
              {user.karma || 0} karma
            </Badge>
            <small className="text-muted">Level {user.level || 1}</small>
          </div>
        </div>
        
        {!isCurrentUser && (
          <Button
            variant={isFollowing ? "outline-secondary" : "outline-primary"}
            size="sm"
            onClick={handleFollowToggle}
            disabled={loading}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        )}
      </div>
    )
  }

  return (
    <Card className="user-card shadow-sm">
      <Card.Body>
        {/* User Header */}
        <div className="d-flex align-items-start mb-3">
          <Link to={`/profile/${user.id}`} className="flex-shrink-0">
            <div className="position-relative">
              <img
                src={user.avatar || 'https://via.placeholder.com/80'}
                alt={user.username}
                className="rounded-circle border"
                width="80"
                height="80"
                style={{ objectFit: 'cover' }}
              />
              {user.isOnline && (
                <Badge 
                  bg="success" 
                  className="position-absolute bottom-0 end-0"
                  style={{ width: '12px', height: '12px', borderRadius: '50%' }}
                  title="Online"
                ></Badge>
              )}
            </div>
          </Link>
          
          <div className="flex-grow-1 ms-3">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <Card.Title className="mb-1">
                  <Link to={`/profile/${user.id}`} className="text-decoration-none text-dark">
                    u/{user.username}
                  </Link>
                  {user.isVerified && (
                    <Badge bg="primary" className="ms-2">
                      <i className="bi bi-check-circle"></i>
                    </Badge>
                  )}
                </Card.Title>
                <Card.Subtitle className="text-muted mb-2">
                  {user.bio || 'No bio yet'}
                </Card.Subtitle>
              </div>
              
              {!isCurrentUser && (
                <Button
                  variant={isFollowing ? "outline-secondary" : "primary"}
                  size="sm"
                  onClick={handleFollowToggle}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : isFollowing ? (
                    <>
                      <i className="bi bi-check me-1"></i>
                      Following
                    </>
                  ) : (
                    <>
                      <i className="bi bi-plus me-1"></i>
                      Follow
                    </>
                  )}
                </Button>
              )}
            </div>
            
            {/* User Stats */}
            {showStats && (
              <div className="row text-center mt-3">
                <div className="col-4">
                  <div className="h5 mb-1">{user.followerCount?.toLocaleString() || 0}</div>
                  <small className="text-muted">Followers</small>
                </div>
                <div className="col-4">
                  <div className="h5 mb-1">{user.followingCount?.toLocaleString() || 0}</div>
                  <small className="text-muted">Following</small>
                </div>
                <div className="col-4">
                  <div className="h5 mb-1">{user.postCount?.toLocaleString() || 0}</div>
                  <small className="text-muted">Posts</small>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Level Progress */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-muted">
              Level {user.level || 1}
            </small>
            <small className="text-muted">
              {levelProgress.currentXP} / {levelProgress.xpForNextLevel} XP
            </small>
          </div>
          <ProgressBar 
            now={levelProgress.progress} 
            variant="warning" 
            className="mb-2" 
            style={{ height: '6px' }}
          />
        </div>

        {/* User Badges */}
        {user.badges?.length > 0 && (
          <div className="mb-3">
            <small className="text-muted d-block mb-2">Badges</small>
            <div className="d-flex flex-wrap gap-1">
              {user.badges.slice(0, 5).map((badge, index) => (
                <Badge key={index} bg="light" text="dark" className="d-flex align-items-center">
                  <i className="bi bi-award me-1"></i>
                  {badge}
                </Badge>
              ))}
              {user.badges.length > 5 && (
                <Badge bg="light" text="dark">
                  +{user.badges.length - 5} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* User Skills/Tags */}
        {user.skills?.length > 0 && (
          <div>
            <small className="text-muted d-block mb-2">Skills</small>
            <div className="d-flex flex-wrap gap-1">
              {user.skills.slice(0, 5).map((skill, index) => (
                <Badge key={index} bg="info" className="text-white">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card.Body>
      
      <Card.Footer className="bg-transparent">
        <div className="d-flex justify-content-between text-muted">
          <small>
            <i className="bi bi-calendar me-1"></i>
            Joined {new Date(user.createdAt).toLocaleDateString()}
          </small>
          <div>
            <Badge bg="warning" className="me-2">
              {user.karma || 0} karma
            </Badge>
            <Badge bg="success">
              {user.coins || 0} coins
            </Badge>
          </div>
        </div>
      </Card.Footer>
    </Card>
  )
}

export default UserCard