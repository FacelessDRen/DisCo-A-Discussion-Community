import React from 'react'
import JoinLeaveButton from './JoinLeaveButton'
import { useNavigate } from 'react-router-dom'

const CommunityHeader = ({ community }) => {
    const navigate = useNavigate()
    
    const handleCreatePost = () => {
    navigate('/create-post', {
      state: { communityId: community.id, communityName: community.name }
    })
  }

  return (
    <div className="community-header">
      <div className="community-header-inner">
        {/* Community Avatar */}
        <div className="communityAvatar">
          <img
            src={community.avatarUrl}
            alt={`r/${community.name}`}
            className="communityAvatar-img"
          />
        </div>

        {/* Community Info */}
        <div className="community-info">
          <h3>r/{community.name}</h3>
          <span>{community.memberCount} members</span>
        </div>

        {/* Community Actions */}
        <div className="community-actions">
          {community.member && (
            <button className="create-post-btn" onClick={handleCreatePost}>Create Post</button>
          )}
          <JoinLeaveButton community={community} />
        </div>
      </div>
    </div>
  )
}

export default CommunityHeader
