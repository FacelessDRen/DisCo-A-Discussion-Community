import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { createCommunity } from '../../store/slices/communitySlice'
import {
  Card,
  Form,
  Button,
  Alert,
  Row,
  Col,
  InputGroup
} from 'react-bootstrap'

const PRIMARY_COLOR = '#8B4513' // Reddit orange

const generateSlug = (name) =>
  name
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '')

const CommunityForm = ({ onClose, onSuccess }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(null)

  const initialFormData = {
    name: '',
    slug: '',
    description: '',
    isPrivate: false
  }

  const [formData, setFormData] = useState(initialFormData)

  // -------------------- handlers --------------------

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData(prev => {
      if (name === 'name') {
        return {
          ...prev,
          name: value,
          slug: generateSlug(value)
        }
      }
      return {
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }
    })
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    setImageFile(file)
    if (file) setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name.match(/^[a-zA-Z0-9_]{3,30}$/)) {
      setError('Community name must be 3–30 characters (letters, numbers, underscore only)')
      return
    }

    setLoading(true)
    setError('')

    const formDataToSend = new FormData()
    formDataToSend.append('name', formData.name)
    formDataToSend.append('slug', formData.slug)
    formDataToSend.append('description', formData.description)
    formDataToSend.append('isPrivate', formData.isPrivate)
    if (imageFile) formDataToSend.append('image', imageFile)

    try {
      const result = await dispatch(createCommunity(formDataToSend)).unwrap()
      onSuccess?.()
      onClose?.()
      navigate(`/communities/${result.id}`)
    } catch (err) {
      setError(err || 'Failed to create community')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData(initialFormData)
    setImageFile(null)
    setPreview(null)
    onClose?.()
  }

  // -------------------- UI --------------------

  return (
    <Card className="shadow-sm">
      <Card.Header style={{ background: PRIMARY_COLOR, color: '#fff' }}>
        <h5 className="mb-0">Create a Community</h5>
      </Card.Header>

      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={12}>
              <Form.Label>Community Name</Form.Label>
              <InputGroup>
                <InputGroup.Text>r/</InputGroup.Text>
                <Form.Control
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="community_name"
                  required
                />
              </InputGroup>
              <small className="text-muted">
                Letters, numbers, underscore only
              </small>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Label>Slug</Form.Label>
              <Form.Control
                name="slug"
                value={formData.slug}
                onChange={handleChange}
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Label>Community Image</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
              {preview && (
                <img
                  src={preview}
                  alt="preview"
                  className="mt-2"
                  style={{
                    width: 120,
                    height: 120,
                    objectFit: 'cover',
                    borderRadius: 8
                  }}
                />
              )}
            </Col>
          </Row>

          <Row className="mb-4">
            <Col>
              <Form.Check
                type="switch"
                label="Private Community"
                name="isPrivate"
                checked={formData.isPrivate}
                onChange={handleChange}
              />
            </Col>
          </Row>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="secondary" onClick={handleCancel} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              style={{ background: PRIMARY_COLOR, border: 'none' }}
            >
              {loading ? 'Creating...' : 'Create Community'}
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default CommunityForm
