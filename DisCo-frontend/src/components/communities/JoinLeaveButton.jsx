import React, { useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { joinCommunity, leaveCommunity } from '../../store/slices/communitySlice';

const PRIMARY = '#8B4513';

const JoinLeaveButton = ({ community, refreshMembers }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  if (!community) return null;
  console.log("isMember",community.member)
  const handleClick = async () => {
    try {
      setLoading(true);
      if (community.member) {
        await dispatch(leaveCommunity(community.id)).unwrap();
      } else {
        await dispatch(joinCommunity(community.id)).unwrap();
      }

      // Refresh members list if callback provided
      if (refreshMembers) refreshMembers();
    } catch (err) {
      console.error('Failed to join/leave community', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={community.member ? 'outline-danger' : 'primary'}
      onClick={handleClick}
      disabled={loading}
      style={{
        backgroundColor: !community.member ? PRIMARY : undefined,
        borderColor: PRIMARY,
      }}
    >
      {loading ? <Spinner size="sm" /> : community.member ? 'Leave' : 'Join'}
    </Button>
  );
};

export default JoinLeaveButton;
