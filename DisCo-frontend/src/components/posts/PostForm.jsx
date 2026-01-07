import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import postService from '../../services/postService'
import { fetchCommunities } from '../../store/slices/communitySlice'
import { Card, Form, Button, Row, Col, Image, Modal, Alert } from 'react-bootstrap'
import { X } from 'lucide-react'

const PRIMARY_COLOR = '#8B4513'
const DRAFT_KEY = 'postDraft'

const PostForm = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { communities } = useSelector(state => state.communities)

  const isEdit = Boolean(id)
  const locationPost = location.state?.post
  const preSelectedCommunityId = location.state?.communityId || '';
  const preSelectedCommunityName = location.state?.communityName || '';

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    communityId: preSelectedCommunityId,
    isPaid: false,
    price: 0,
    tierAccess: 'free',
    images: []
  })
  const [existingImages, setExistingImages] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showDraftModal, setShowDraftModal] = useState(false)

  // Fetch communities
  useEffect(() => {
    dispatch(fetchCommunities())
  }, [dispatch])

  // Load post for editing or check draft for new post
  useEffect(() => {
    const loadPost = async () => {
      if (isEdit) {
        try {
          const p = locationPost || await postService.getPost(id)
          setFormData({
            title: p.title || '',
            content: p.content || '',
            communityId: p.community?.id || '',
            isPaid: p.isPaid || false,
            price: p.price || 0,
            tierAccess: p.tierAccess || 'free',
            images: []
          })
          setExistingImages(p.images || [])
        } catch (err) {
          console.error(err)
          setError('Failed to load post')
        }
      } else {
        // New post: check draft
        const draft = localStorage.getItem(DRAFT_KEY)
        if (draft) setShowDraftModal(true)
      }
    }
    loadPost()
  }, [id, isEdit, locationPost])

  // Draft restore/discard
  const restoreDraft = () => {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY))
    if (draft) setFormData(draft)
    setShowDraftModal(false)
  }

  const discardDraft = () => {
    localStorage.removeItem(DRAFT_KEY)
    setShowDraftModal(false)
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Handle new image selection
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    setFormData(prev => ({ ...prev, images: files }))
    setImagePreviews(files.map(f => URL.createObjectURL(f)))
  }

  // Remove existing image
  const removeExistingImage = (img) => {
    setExistingImages(prev => prev.filter(i => i !== img))
  }

  // Auto-save draft for new posts
  useEffect(() => {
    if (!isEdit) localStorage.setItem(DRAFT_KEY, JSON.stringify(formData))
  }, [formData, isEdit])

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const fd = new FormData()
      Object.entries(formData).forEach(([k, v]) => {
        if (k !== 'images') fd.append(k, v)
      })
      formData.images.forEach(img => fd.append('images', img))
      fd.append('existingImages', JSON.stringify(existingImages))

      if (isEdit) await postService.updatePost(id, fd)
      else {
        await postService.createPost(fd)
        localStorage.removeItem(DRAFT_KEY)
      }
      navigate('/feed')
    } catch (err) {
      console.error(err)
      setError('Failed to save post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Draft Modal */}
      {/* <Modal show={showDraftModal} onHide={() => setShowDraftModal(false)}>
        <Modal.Header closeButton><Modal.Title>Restore Draft</Modal.Title></Modal.Header>
        <Modal.Body>You have a saved draft. Do you want to restore it?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={discardDraft}>Discard</Button>
          <Button variant="primary" onClick={restoreDraft}>Restore</Button>
        </Modal.Footer>
      </Modal> */}

      <Card className="shadow">
        <Card.Header style={{ backgroundColor: PRIMARY_COLOR, color: '#fff' }}>
          <h4>{isEdit ? 'Edit Post' : 'Create Post'}</h4>
        </Card.Header>

        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control name="title" value={formData.title} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Content</Form.Label>
              <Form.Control as="textarea" rows={6} name="content" value={formData.content} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Community</Form.Label>
              <Form.Select name="communityId" value={formData.communityId} onChange={handleChange} required>
                <option value="">Select community</option>
                {communities.map((c) => <option key={c.id} value={c.id}>r/{c.name}</option>)}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check type="switch" id="paid-switch" label="Paid Content" name="isPaid" checked={formData.isPaid} onChange={handleChange} />
            </Form.Group>

            {formData.isPaid && (
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Price (Coins)</Form.Label>
                    <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} min="0" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Tier Access</Form.Label>
                    <Form.Select name="tierAccess" value={formData.tierAccess} onChange={handleChange}>
                      <option value="free">Free</option>
                      <option value="bronze">Bronze+</option>
                      <option value="silver">Silver+</option>
                      <option value="gold">Gold</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            )}

            {/* Existing images */}
            {existingImages.length > 0 && (
              <Row className="mb-3">
                {existingImages.map((img, i) => (
                  <Col xs={3} key={i} className="position-relative">
                    <Image src={img} thumbnail />
                    <Button size="sm" variant="danger" className="position-absolute top-0 end-0" onClick={() => removeExistingImage(img)}><X size={14} /></Button>
                  </Col>
                ))}
              </Row>
            )}

            {/* New images */}
            <Form.Group className="mb-3">
              <Form.Label>Add Images</Form.Label>
              <Form.Control type="file" multiple onChange={handleFileChange} />
              <Row className="mt-2">
                {imagePreviews.map((src, i) => <Col xs={3} key={i}><Image src={src} thumbnail /></Col>)}
              </Row>
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="submit" disabled={loading} style={{ backgroundColor: PRIMARY_COLOR }}>
                {loading ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </>
  )
}

export default PostForm
