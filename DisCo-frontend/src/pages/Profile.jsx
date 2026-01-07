import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Container, Image, Nav, Button, Card, Modal, Form, Alert } from 'react-bootstrap'
import PostCard from '../components/posts/PostCard'
import postService from '../services/postService'
import {
  fetchCurrentUser,
  fetchUserByUsername,
  updateProfile,
  updateAvatar,
  changePassword
} from '../store/slices/userSlice'

const Profile = () => {
  const { username } = useParams()
  const dispatch = useDispatch()

  const { currentUser, profileUser, loading, error } = useSelector(state => state.users)

  const [activeTab, setActiveTab] = useState('overview')
  const [posts, setPosts] = useState([])
  const [comments, setComments] = useState([])
  const [hiddenPosts, setHiddenPosts] = useState([])

  // Modal states
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // Form states
  const [formData, setFormData] = useState({ username: '', bio: '' })
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('/default-avatar.png')
  const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [formError, setFormError] = useState('')

  const isOwner = currentUser?.id === profileUser?.id

  // Fetch users
  useEffect(() => {
    dispatch(fetchCurrentUser())
    dispatch(fetchUserByUsername(username))
  }, [username, dispatch])

  // Update form when profileUser loads
  useEffect(() => {
    if (profileUser) {
      setFormData({ username: profileUser.username, bio: profileUser.bio || '' })
      setAvatarPreview(profileUser.avatarUrl || '/default-avatar.png')
    }
  }, [profileUser])

  // Fetch posts/comments/hidden
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        if (activeTab === 'posts') {
          const data = await postService.getUserPosts(username)
          setPosts(data)
        } else if (activeTab === 'comments') {
          const data = await postService.getComments(username)
          setComments(data)
        } else if (activeTab === 'hidden' && isOwner) {
          const data = await postService.getHiddenPosts(currentUser.id)
          setHiddenPosts(data)
        }
      } catch (err) {
        console.error(err)
      }
    }
    fetchPosts()
  }, [activeTab, username, currentUser, isOwner])

  // --- Handlers ---
  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    setAvatarFile(file)
    if (file) {
      const previewUrl = URL.createObjectURL(file)
      setAvatarPreview(previewUrl)
    }
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({ ...prev, [name]: value }))
  }

  const handleSaveProfile = async () => {
    try {
      setFormError('')
      await dispatch(updateProfile({ username: formData.username, bio: formData.bio })).unwrap()
      if (avatarFile) {
        await dispatch(updateAvatar(avatarFile)).unwrap()
      }
      setShowProfileModal(false)
    } catch (err) {
      setFormError(err || 'Failed to update profile')
    }
  }

  const handleSavePassword = async () => {
    try {
      setFormError('')
      if (passwordData.newPassword !== passwordData.confirmPassword) {
        setFormError('New password and confirm password do not match')
        return
      }
      await dispatch(changePassword(passwordData)).unwrap()
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' })
      setShowPasswordModal(false)
      alert('Password updated successfully')
    } catch (err) {
      setFormError(err || 'Failed to change password')
    }
  }

  const handleHide = async (postId) => {
    try {
      await postService.hidePost(postId)
      // Remove from posts and add to hiddenPosts
      setPosts(prev => prev.filter(p => p.id !== postId))
      const hiddenPost = posts.find(p => p.id === postId)
      if (hiddenPost) setHiddenPosts(prev => [hiddenPost, ...prev])
    } catch (err) {
      console.error(err)
      alert('Failed to hide post')
    }
  }

  const handleUnhide = async (postId) => {
    try {
      await postService.hidePost(postId) // backend toggle
      // Remove from hiddenPosts and add back to posts
      setHiddenPosts(prev => prev.filter(p => p.id !== postId))
      const unhiddenPost = hiddenPosts.find(p => p.id === postId)
      if (unhiddenPost) setPosts(prev => [unhiddenPost, ...prev])
    } catch (err) {
      console.error(err)
      alert('Failed to unhide post')
    }
  }

  const renderContent = () => {

    if (activeTab === 'posts') {
      if (!posts.length) return <p>No posts yet.</p>
      return posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          currentUser={currentUser}
          handleVote={() => {}}
          onHide={handleHide}
        />
      ))
    }

    // if (activeTab === 'comments') {
    //   if (!comments.length) return <p>No comments yet.</p>
    //   return comments.map(comment => (
    //     <Card key={comment.id} className="mb-3">
    //       <Card.Body>
    //         <Card.Text>{comment.text}</Card.Text>
    //         <small className="text-muted">On post: {comment.postTitle}</small>
    //       </Card.Body>
    //     </Card>
    //   ))
    // }

    if (activeTab === 'comments') {
  if (!comments.length) return <p className="text-muted text-center py-4">No comments yet.</p>
  return comments.map(comment => (
    <Card key={comment.id} className="mb-3 shadow-sm border-0">
      <Card.Body>
        <div className="mb-2">
          <small className="text-muted">
            <i className="bi bi-chat-left-text me-1"></i>
            {profileUser.username} commented on 
            <a 
              href={`/post/${comment.postId}`} 
              className="ms-1 fw-bold text-decoration-none text-dark hover-primary"
            >
              {comment.postTitle || 'Untitled Post'}
            </a>
          </small>
        </div>
        <Card.Text className="p-3 bg-light rounded border-start border-4 border-primary">
          {comment.content || comment.text}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <small className="text-muted">
            {new Date(comment.createdAt).toLocaleDateString()}
          </small>
          <Button 
            variant="link" 
            size="sm" 
            className="text-decoration-none p-0" 
            href={`/post/${comment.postId}`}
          >
            View Thread →
          </Button>
        </div>
      </Card.Body>
    </Card>
  ))
}

    if (activeTab === 'hidden') {
      if (!hiddenPosts.length) return <p>No hidden posts.</p>
      return hiddenPosts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          currentUser={currentUser}
          handleVote={() => {}}
          onHide={handleHide}
          onUnhide={handleUnhide}
        />
      ))
    }

    return (
      <div className="text-center py-5">
        <Image src="/snoo.png" width={120} className="mb-4 opacity-75" />
        <h5 className="fw-bold">No {activeTab} yet</h5>
      </div>
    )
  }

  if (!profileUser) return <p>Loading profile...</p>

  return (
    <Container className="profile-page py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center">
          {/* <Image src={avatarPreview} roundedCircle width={72} height={72} className="me-3" /> */}
          <Image 
  src={avatarPreview.startsWith('blob:') || avatarPreview.startsWith('http') 
    ? avatarPreview 
    : `http://localhost:8080${avatarPreview}`} 
  roundedCircle 
  width={72} 
  height={72} 
  className="me-3" 
  style={{ objectFit: 'cover' }}
  onError={(e) => { e.target.src = 'https://via.placeholder.com/72'; }}
/>
          <div>
            <h4 className="mb-0 fw-bold">{profileUser.username}</h4>
            <div className="text-muted">{profileUser.bio}</div>
          </div>
        </div>

        {isOwner && (
          <div className="d-flex gap-2">
            <Button onClick={() => setShowProfileModal(true)}>Edit Profile</Button>
            <Button variant="warning" onClick={() => setShowPasswordModal(true)}>Change Password</Button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <Nav variant="tabs" activeKey={activeTab} onSelect={k => setActiveTab(k)} className="profile-tabs mb-3">
        <Nav.Item><Nav.Link eventKey="overview">Overview</Nav.Link></Nav.Item>
        <Nav.Item><Nav.Link eventKey="posts">Posts</Nav.Link></Nav.Item>
        <Nav.Item><Nav.Link eventKey="comments">Comments</Nav.Link></Nav.Item>
        {isOwner && <Nav.Item><Nav.Link eventKey="hidden">Hidden</Nav.Link></Nav.Item>}
      </Nav>

      <div className="profile-content">{renderContent()}</div>

      {/* Profile Edit Modal */}
      <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {formError && <Alert variant="danger">{formError}</Alert>}
          <Form.Group className="mb-2">
            <Form.Label>Username</Form.Label>
            <Form.Control type="text" name="username" value={formData.username} onChange={handleFormChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Bio</Form.Label>
            <Form.Control as="textarea" name="bio" value={formData.bio} onChange={handleFormChange} rows={2} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Avatar</Form.Label>
            <Form.Control type="file" onChange={handleAvatarChange} />
          </Form.Group>
          {avatarPreview && <Image src={avatarPreview} roundedCircle width={72} height={72} className="mt-2" />}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowProfileModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleSaveProfile}>Save</Button>
        </Modal.Footer>
      </Modal>

      {/* Change Password Modal */}
      <Modal show={showPasswordModal} onHide={() => setShowPasswordModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {formError && <Alert variant="danger">{formError}</Alert>}
          <Form.Group className="mb-2">
            <Form.Label>Old Password</Form.Label>
            <Form.Control type="password" name="oldPassword" value={passwordData.oldPassword} onChange={handlePasswordChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>New Password</Form.Label>
            <Form.Control type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control type="password" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleSavePassword}>Change Password</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default Profile
