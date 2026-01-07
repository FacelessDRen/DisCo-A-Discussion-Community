import { useEffect, useState } from 'react'
import communityService from '../../services/communityService'

const MembersSidebar = ({ communityId }) => {
  const [members, setMembers] = useState([])

  useEffect(() => {
    communityService.getMembers(communityId)
      .then(setMembers)
  }, [communityId])

  return (
    <div className="border rounded p-3">
      <h6>👥 Members ({members.length})</h6>
      {members.map(m => (
        <div key={m.id} className="mb-2">
          {m.user.username} ({m.role})
        </div>
      ))}
    </div>
  )
}

export default MembersSidebar
