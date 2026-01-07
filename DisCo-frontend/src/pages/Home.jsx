import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Button } from 'react-bootstrap'

const Home = () => {
  return (
    <Container className="py-5">
      <Row className="align-items-center">
        <Col lg={6}>
          <h1 className="display-4 fw-bold mb-4">Welcome to CommunityHub</h1>
          <p className="lead mb-4">
            Connect with communities, share knowledge, and grow together.
          </p>
          <div className="d-flex gap-3">
            <Button as={Link} to="/register" variant="primary" size="lg">
              Get Started
            </Button>
            <Button as={Link} to="/login" variant="outline-primary" size="lg">
              Login
            </Button>
          </div>
        </Col>
        <Col lg={6}>
          {/* Add illustration or image */}
        </Col>
      </Row>
    </Container>
  )
}

export default Home