import React from 'react'
import { ArrowBigUp, ArrowBigDown } from 'lucide-react'

const MAIN_COLOR = '#8B4513'

const VoteButtons = ({ votes, userVote, handleVote }) => {
  return (
    <div className="d-flex align-items-center">
      <ArrowBigUp
        size={20}
        className={`vote-btn up ${userVote === 1 ? 'active' : ''}`}
        style={{ color: userVote === 1 ? MAIN_COLOR : undefined, cursor: 'pointer' }}
        onClick={() => handleVote && handleVote(1)}
      />
      <span className="mx-1 fw-bold">{votes ?? 0}</span>
      <ArrowBigDown
        size={20}
        className={`vote-btn down ${userVote === -1 ? 'active' : ''}`}
        style={{ color: userVote === -1 ? MAIN_COLOR : undefined, cursor: 'pointer' }}
        onClick={() => handleVote && handleVote(-1)}
      />
    </div>
  )
}

export default VoteButtons
