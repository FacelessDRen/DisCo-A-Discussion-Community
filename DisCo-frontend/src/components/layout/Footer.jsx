// import React from 'react'
// import { Container, Row, Col } from 'react-bootstrap'
// import { Link } from 'react-router-dom'

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-light mt-auto py-4">
//       <Container>
//         <Row>
//           <Col md={4} className="mb-4">
//             <h5 className="mb-3">
//               <i className="bi bi-people-fill me-2"></i>
//               CommunityHub
//             </h5>
//             <p className="text-muted">
//               A platform for communities to share, discuss, and connect.
//             </p>
//           </Col>
//           <Col md={2} className="mb-4">
//             <h6 className="mb-3">Company</h6>
//             <ul className="list-unstyled">
//               <li><Link to="/about" className="text-muted text-decoration-none">About</Link></li>
//               <li><Link to="/careers" className="text-muted text-decoration-none">Careers</Link></li>
//               <li><Link to="/press" className="text-muted text-decoration-none">Press</Link></li>
//             </ul>
//           </Col>
//           <Col md={2} className="mb-4">
//             <h6 className="mb-3">Help</h6>
//             <ul className="list-unstyled">
//               <li><Link to="/help" className="text-muted text-decoration-none">Help Center</Link></li>
//               <li><Link to="/rules" className="text-muted text-decoration-none">Rules</Link></li>
//               <li><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
//             </ul>
//           </Col>
//           <Col md={2} className="mb-4">
//             <h6 className="mb-3">Legal</h6>
//             <ul className="list-unstyled">
//               <li><Link to="/privacy" className="text-muted text-decoration-none">Privacy</Link></li>
//               <li><Link to="/terms" className="text-muted text-decoration-none">Terms</Link></li>
//               <li><Link to="/cookies" className="text-muted text-decoration-none">Cookies</Link></li>
//             </ul>
//           </Col>
//         </Row>
//         <hr className="bg-secondary" />
//         <Row className="align-items-center">
//           <Col md={6}>
//             <p className="mb-0 text-muted">
//               © {new Date().getFullYear()} CommunityHub. All rights reserved.
//             </p>
//           </Col>
//           <Col md={6} className="text-md-end">
//             <div className="social-icons">
//               <a href="#" className="text-light me-3">
//                 <i className="bi bi-twitter"></i>
//               </a>
//               <a href="#" className="text-light me-3">
//                 <i className="bi bi-facebook"></i>
//               </a>
//               <a href="#" className="text-light">
//                 <i className="bi bi-instagram"></i>
//               </a>
//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </footer>
//   )
// }

// export default Footer


import React from 'react'
import { Container, Row, Col, Nav } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Footer = () => {
  const footerLinks = {
    'Community': [
      { label: 'About', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Press', path: '/press' },
      { label: 'Advertise', path: '/advertise' },
    ],
    'Help': [
      { label: 'Help Center', path: '/help' },
      { label: 'Safety Center', path: '/safety' },
      { label: 'Community Guidelines', path: '/rules' },
      { label: 'Contact Us', path: '/contact' },
    ],
    'Legal': [
      { label: 'User Agreement', path: '/agreement' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Content Policy', path: '/content-policy' },
      { label: 'Cookie Policy', path: '/cookies' },
    ],
    'Technology': [
      { label: 'API', path: '/api' },
      { label: 'Open Source', path: '/opensource' },
      { label: 'Status', path: '/status' },
      { label: 'Developers', path: '/developers' },
    ],
  }

  return (
    <footer className="footer mt-auto border-top bg-light">
      <Container fluid className="py-4">
        <Row>
          {/* Logo and Description */}
          <Col md={3} className="mb-4 mb-md-0">
            <div className="d-flex align-items-center mb-3">
              <div className="logo-icon bg-brown rounded-circle d-flex align-items-center justify-content-center me-2" 
                   style={{ width: 32, height: 32 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                  <path d="M2 17L12 22L22 17" />
                  <path d="M2 12L12 17L22 12" />
                </svg>
              </div>
              <span className="fw-bold text-brown" style={{ fontSize: '1.25rem' }}>
                Community
              </span>
            </div>
            <p className="text-muted small">
              A place where communities come together to share ideas, stories, and experiences.
            </p>
            <div className="mt-3">
              <small className="text-muted">© 2024 Community, Inc. All rights reserved.</small>
            </div>
          </Col>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <Col md={2} key={category} className="mb-4 mb-md-0">
              <h6 className="fw-bold mb-3 text-brown">{category}</h6>
              <Nav className="flex-column">
                {links.map((link) => (
                  <Nav.Link 
                    key={link.path}
                    as={Link}
                    to={link.path}
                    className="text-muted small py-1"
                  >
                    {link.label}
                  </Nav.Link>
                ))}
              </Nav>
            </Col>
          ))}

          {/* Newsletter & Social */}
          <Col md={3}>
            <h6 className="fw-bold mb-3 text-brown">Stay Updated</h6>
            <div className="mb-3">
              <p className="small text-muted mb-2">
                Subscribe to our newsletter for updates and announcements.
              </p>
              <div className="input-group input-group-sm">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Your email" 
                />
                <button className="btn btn-brown" type="button">
                  Subscribe
                </button>
              </div>
            </div>
            
            <div className="mt-4">
              <h6 className="fw-bold mb-3 text-brown">Follow Us</h6>
              <div className="d-flex gap-3">
                <a href="#" className="text-muted">
                  <i className="bi bi-twitter" style={{ fontSize: '1.2rem' }}></i>
                </a>
                <a href="#" className="text-muted">
                  <i className="bi bi-facebook" style={{ fontSize: '1.2rem' }}></i>
                </a>
                <a href="#" className="text-muted">
                  <i className="bi bi-instagram" style={{ fontSize: '1.2rem' }}></i>
                </a>
                <a href="#" className="text-muted">
                  <i className="bi bi-github" style={{ fontSize: '1.2rem' }}></i>
                </a>
                <a href="#" className="text-muted">
                  <i className="bi bi-reddit" style={{ fontSize: '1.2rem' }}></i>
                </a>
              </div>
            </div>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <Row className="mt-4 pt-3 border-top">
          <Col className="text-center text-md-start">
            <small className="text-muted">
              Community is a platform for communities to connect, share, and grow.
            </small>
          </Col>
          <Col className="text-center text-md-end">
            <small className="text-muted">
              Language: <a href="#" className="text-brown">English</a> • 
              Country: <a href="#" className="text-brown">United States</a>
            </small>
          </Col>
        </Row>
      </Container>

      <style jsx="true">{`
        .footer {
          background-color: #f8f9fa;
        }
        
        .logo-icon {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
        }
        
        .text-brown {
          color: #8B4513 !important;
        }
        
        .btn-brown {
          background-color: #8B4513;
          border-color: #8B4513;
          color: white;
        }
        
        .btn-brown:hover {
          background-color: #A0522D;
          border-color: #A0522D;
        }
        
        .nav-link:hover {
          color: #8B4513 !important;
        }
        
        .input-group .form-control:focus {
          border-color: #8B4513;
          box-shadow: 0 0 0 0.25rem rgba(139, 69, 19, 0.25);
        }
        
        a.text-muted:hover {
          color: #8B4513 !important;
        }
      `}</style>
    </footer>
  )
}

export default Footer