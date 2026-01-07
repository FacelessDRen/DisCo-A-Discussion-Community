import React from 'react';
import { Container, Row, Col, Nav, Card } from 'react-bootstrap';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  Users, 
  FileText, 
  PieChart, 
  ShieldAlert, 
  ArrowLeft,
  LayoutDashboard
} from 'lucide-react';

const AdminDashboardLayout = () => {
  const location = useLocation();
  const brownColor = '#8B4513';

  // Helper to check if a link is active
  const isActive = (path) => location.pathname === path;

  const navItemStyle = (path) => ({
    color: isActive(path) ? '#white' : '#555',
    backgroundColor: isActive(path) ? brownColor : 'transparent',
    borderRadius: '12px',
    transition: 'all 0.2s ease',
    fontWeight: isActive(path) ? '600' : '400',
  });

  return (
    <Container fluid className="py-4 bg-light" style={{ minHeight: 'calc(100vh - 56px)' }}>
      <Row>
        {/* Admin Sidebar */}
        <Col md={3} lg={2} className="mb-4">
          <Card className="border-0 shadow-sm overflow-hidden" style={{ borderRadius: '15px' }}>
            <div className="p-3 bg-brown text-white text-center py-4" style={{ backgroundColor: brownColor }}>
              <h5 className="mb-0 fw-bold">Admin Panel</h5>
              <small className="opacity-75">DisCo Management</small>
            </div>
            
            <Card.Body className="p-2">
              <Nav className="flex-column gap-1">
                <Link to="/" className="text-decoration-none text-muted small p-2 mb-2 d-flex align-items-center gap-2 border-bottom">
                  <ArrowLeft size={14} /> Exit to Feed
                </Link>

                <Nav.Link 
                  as={Link} to="/admin" 
                  className={`d-flex align-items-center gap-2 p-2 ${isActive('/admin') ? 'text-white' : 'text-dark hover-light'}`}
                  style={navItemStyle('/admin')}
                >
                  <LayoutDashboard size={18} /> Overview
                </Nav.Link>

                <Nav.Link 
                  as={Link} to="/admin/users" 
                  className={`d-flex align-items-center gap-2 p-2 ${isActive('/admin/users') ? 'text-white' : 'text-dark'}`}
                  style={navItemStyle('/admin/users')}
                >
                  <Users size={18} /> Users
                </Nav.Link>

                <Nav.Link 
                  as={Link} to="/admin/posts" 
                  className={`d-flex align-items-center gap-2 p-2 ${isActive('/admin/posts') ? 'text-white' : 'text-dark'}`}
                  style={navItemStyle('/admin/posts')}
                >
                  <FileText size={18} /> Moderation
                </Nav.Link>

                <Nav.Link 
                  as={Link} to="/admin/reports" 
                  className={`d-flex align-items-center gap-2 p-2 ${isActive('/admin/reports') ? 'text-white' : 'text-danger'}`}
                  style={navItemStyle('/admin/reports')}
                >
                  <ShieldAlert size={18} /> Reports
                </Nav.Link>
              </Nav>
            </Card.Body>
          </Card>
        </Col>

        {/* Content Area */}
        <Col md={9} lg={10}>
          <Card className="border-0 shadow-sm p-4" style={{ borderRadius: '15px', minHeight: '80vh' }}>
            {/* The individual admin pages render here */}
            <Outlet />
          </Card>
        </Col>
      </Row>

      <style jsx="true">{`
        .hover-light:hover {
          background-color: rgba(139, 69, 19, 0.05) !important;
          border-radius: 12px;
        }
        .bg-brown {
          background-color: #8B4513 !important;
        }
      `}</style>
    </Container>
  );
};

export default AdminDashboardLayout;