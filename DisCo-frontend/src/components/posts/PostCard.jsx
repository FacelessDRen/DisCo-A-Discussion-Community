import React, { useState, useEffect } from 'react'
import {
  Card,
  Badge,
  Button,
  Dropdown,
  Modal,
  Carousel,
  OverlayTrigger,
  Tooltip,
  Row,    // Added
  Col     // Added
} from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import {
  MessageCircle,
  Share2,
  Bookmark,
  MoreVertical,
  Edit,
  Trash2,
  Lock // Added for visual feedback
} from 'lucide-react'
import VoteButtons from '../common/VoteButtons'
import api from '../../services/api'
import postService from '../../services/postService'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const PostCard = ({ post, handleVote, currentUser, onHide, onUnhide, onDelete }) => {
  const [showMore, setShowMore] = useState(false)
  const [saved, setSaved] = useState(false)
  const [images, setImages] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [posts, setPosts] = useState()
  const navigate = useNavigate()
  const community = post.community || {}
  const author = post.user || {}
  const isOwner = currentUser?.id === author.id

  const isLocked = post.status === 'LOCKED';

  // Helper to construct image URLs safely
  const getFullImageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('http') ? path : `${API_URL}${path}`;
  };

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await api.get(`/api/posts/${post.id}/images`)
        // Ensure we handle both array of strings or array of objects
        setImages(res.data || [])
      } catch (err) {
        console.error('Failed to load images', err)
      }
    }
    fetchImages()
  }, [post.id])

  const formatTime = (date) => {
    const diff = Math.floor((new Date() - new Date(date)) / 60000)
    if (diff < 60) return `${diff}m ago`
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`
    return `${Math.floor(diff / 1440)}d ago`
  }

  const openModal = (index) => {
    setActiveIndex(index)
    setShowModal(true)
  }

  // const handleHideToggle = async () => {
  //   try {
  //     await postService.hidePost(post.id)
  //     if (!post.hidden && onHide) onHide(post.id)
  //     if (post.hidden && onUnhide) onUnhide(post.id)
  //   } catch (err) {
  //     console.error('Failed to hide/unhide post', err)
  //   }
  // }

  const handleHideToggle = async () => {
  try {
    const response = await postService.hidePost(post.id);
    // The backend usually returns the updated post or a success message
    // We notify the parent that the 'Hide' action was successful
    if (onHide) {
      onHide(post.id); 
    }
  } catch (err) {
    console.error('Failed to hide/unhide post', err);
    alert("Error hiding post");
  }
}

  // const handleDeletePost = async (postId) => {
  //   if (window.confirm("Are you sure you want to delete this post?")) {
  //     try {
  //       await postService.deletePost(postId);
  //       // Update the local state to remove the deleted post from the UI
  //       setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  //     } catch (err) {
  //       console.error("Failed to delete post:", err);
  //       alert("Could not delete the post. You might not have permission.");
  //     }
  //   }
  // };

  const handleDeletePost = async () => { // Remove postId from here, use post.id from props
  if (window.confirm("Are you sure you want to delete this post?")) {
    try {
      await postService.deletePost(post.id);
      
      // Tell the parent component to remove this post from its list
      if (onDelete) {
        onDelete(post.id);
      }
    } catch (err) {
      console.error("Failed to delete post:", err);
      alert("Could not delete the post.");
    }
  }
};

  return (
    <>
      <Card className="mb-4 reddit-post-card shadow-sm border-0">
        <Card.Body className="p-3">
          {/* HEADER */}
          <div className="d-flex justify-content-between mb-2 align-items-center">
            <div className="d-flex align-items-center">
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip>c/{community.name}</Tooltip>}
              >
                <Badge
                  className="me-2 community-badge"
                  onClick={() => navigate(`/communities/${community.id}`)}
                  style={{ cursor: 'pointer', backgroundColor: '#8B4513' }}
                >
                  c/{community.name || 'Unknown'}
                </Badge>
              </OverlayTrigger>

              <small className="text-muted">
                Posted by{' '}
                <span
                  className="username-link fw-bold"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/user/${author.username}`)}
                >
                  u/{author.username}
                </span>
              </small>
              <small className="text-muted ms-2">• {formatTime(post.createdAt)}</small>

              {/* LOCK INDICATOR */}
              {post.status === 'LOCKED' && (
                <Badge bg="warning" text="dark" className="ms-2 d-flex align-items-center gap-1">
                  <Lock size={12} /> Locked
                </Badge>
              )}
            </div>

            {isOwner && (
              <Dropdown align="end">
                <Dropdown.Toggle variant="link" className="p-0 text-muted border-0">
                  <MoreVertical size={18} />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {/* <Dropdown.Item onClick={() => navigate(`/post/${post.id}/edit`)}>
                    <Edit size={14} className="me-2" /> Edit
                  </Dropdown.Item> */}
                  <Dropdown.Item
                    onClick={() => {
                      if (post.status === 'LOCKED') {
                        alert("This post is locked and cannot be edited.");
                      } else {
                        navigate(`/post/${post.id}/edit`);
                      }
                    }}
                    style={{
                      // This shows the 'red circle with a line through it' cursor
                      cursor: post.status === 'LOCKED' ? 'not-allowed' : 'pointer',
                      // This makes the text look faded
                      opacity: post.status === 'LOCKED' ? 0.6 : 1
                    }}
                  >
                    <Edit size={14} className="me-2" /> Edit
                  </Dropdown.Item>
                  <Dropdown.Item className="text-danger" onClick={handleDeletePost}>
                    <Trash2 size={14} className="me-2" /> Delete
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleHideToggle}>
                    <Edit size={14} className="me-2" /> {post.hidden ? 'Unhide' : 'Hide'}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </div>

          {/* TITLE */}
          <h5 className="fw-bold mb-3">{post.title}</h5>

          {/* ✅ UNIFIED REDDIT STYLE IMAGE GRID */}
          {images.length > 0 && (
            <Row className="mb-3 g-2">
              {images.slice(0, 3).map((img, i) => {
                // Handle both simple string arrays or object arrays
                const path = typeof img === 'string' ? img : img.imageUrl;
                return (
                  <Col
                    key={i}
                    xs={images.length === 1 ? 12 : images.length === 2 ? 6 : 4}
                  >
                    <div
                      className="position-relative"
                      style={{ height: 300, overflow: 'hidden', borderRadius: 12 }}
                      onClick={() => openModal(i)}
                    >
                      <img
                        src={getFullImageUrl(path)}
                        alt="post content"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          cursor: 'pointer',
                          transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        onError={(e) => {
                          e.target.onerror = null; // Prevent looping
                          e.target.src = 'https://placehold.co/600x400?text=Image+Not+Found';
                        }}
                      />
                      {i === 2 && images.length > 3 && (
                        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center text-white fw-bold"
                          style={{ backgroundColor: 'rgba(0,0,0,0.5)', pointerEvents: 'none' }}>
                          +{images.length - 3}
                        </div>
                      )}
                    </div>
                  </Col>
                );
              })}
            </Row>
          )}

          {/* CONTENT */}
          <Card.Text className={showMore ? '' : 'text-truncate-3'} style={{ whiteSpace: 'pre-wrap' }}>
            {post.content}
          </Card.Text>

          {post.content?.length > 300 && (
            <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={() => setShowMore(!showMore)}>
              {showMore ? 'Show less' : 'Show more'}
            </Button>
          )}

          {/* FOOTER */}
          <div className="d-flex align-items-center mt-3 pt-2 border-top">
            <VoteButtons
              votes={post.score}
              userVote={post.userVote}
              //handleVote={(dir) => handleVote(post, dir)}
              handleVote={(dir) => !isLocked && handleVote(post, dir)}
              disabled={isLocked}
            />

            {/* <Button variant="link" size="sm" className="ms-3 text-muted text-decoration-none" as={Link} // Use "as={Link}" to let Bootstrap Button act as a Router Link
  to={`/post/${post.id}`}>
              <MessageCircle size={18} className="me-1" /> {post.commentCount || 0}
            </Button> */}

            <Button
              as={Link}
              to={`/post/${post.id}`} // This must match the Route path above
              variant="link"
              className="text-muted text-decoration-none"
            >
              <i className="bi bi-chat-left me-1"></i> {post.commentCount || 0}
            </Button>

            <Button variant="link" size="sm" className="ms-2 text-muted text-decoration-none">
              <Share2 size={18} />
            </Button>

            <Button
              variant="link"
              size="sm"
              className={`ms-2 text-decoration-none ${saved ? 'text-warning' : 'text-muted'}`}
              onClick={() => setSaved(!saved)}
            >
              <Bookmark size={18} fill={saved ? "currentColor" : "none"} className="me-1" />
              {saved ? 'Saved' : 'Save'}
            </Button>
          </div>

          {/* {isOwner && !isLocked && (
            <Dropdown.Item onClick={() => navigate(`/post/${post.id}/edit`)}>
              <Edit size={14} /> Edit
            </Dropdown.Item>
          )} */}

          {isLocked && (
            <small className="text-danger d-block mt-2">
              <Lock size={12} /> This Post is locked. New votes and edits are disabled.
            </small>
          )}

        </Card.Body>
      </Card>

      {/* MODAL CAROUSEL - Updated to use getFullImageUrl */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton className="border-0 position-absolute top-0 end-0 z-index-1" />
        <Modal.Body className="p-0 bg-dark rounded">
          <Carousel
            activeIndex={activeIndex}
            onSelect={(i) => setActiveIndex(i)}
            indicators={images.length > 1}
            interval={null}
          >
            {images.map((img, i) => {
              const path = typeof img === 'string' ? img : img.imageUrl;
              return (
                <Carousel.Item key={i}>
                  <img
                    src={getFullImageUrl(path)}
                    className="d-block w-100"
                    style={{ maxHeight: '80vh', objectFit: 'contain' }}
                    alt="Full view"
                  />
                </Carousel.Item>
              );
            })}
          </Carousel>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default PostCard;