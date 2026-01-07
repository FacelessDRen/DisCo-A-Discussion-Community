import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import {
  Container,
  Navbar,
  Nav,
  Form,
  InputGroup,
  Button,
  Dropdown,
  Badge,
  Image,
  NavDropdown
} from 'react-bootstrap'
import {
  Search,
  House,
  TrendingUp,
  Globe,
  PlusCircle,
  Bell,
  MessageSquare,
  User,
  ChevronDown,
  Menu,
  ShieldCheck
} from 'lucide-react'

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated } = useSelector(state => state.auth)

  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'upvote', user: 'john_doe', content: 'upvoted your post', time: '2h', read: false },
    { id: 2, type: 'comment', user: 'jane_smith', content: 'commented on your post', time: '4h', read: true },
    { id: 3, type: 'award', user: 'bot', content: 'gave you Silver award', time: '1d', read: false },
  ])

  const unreadNotifications = notifications.filter(n => !n.read).length

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  // const navLinks = [
  //   { path: '/', label: 'Home', icon: <House size={20} />, exact: true },
  //   { path: '/popular', label: 'Popular', icon: <TrendingUp size={20} /> },
  //   { path: '/all', label: 'All', icon: <Globe size={20} /> },
  // ]

  return (
    <Navbar expand="md" className="navbar-reddit bg-white border-bottom shadow-sm sticky-top" style={{ zIndex: 1030 }}>
      <Container fluid className="px-3">
        {/* Left Section: Logo & Navigation */}
        <div className="d-flex align-items-center">
          {/* Mobile Menu Toggle */}
          <Button
            variant="link"
            className="d-md-none me-2 p-1 text-dark"
            onClick={() => document.getElementById('sidebarCollapse').click()}
          >
            <Menu size={24} />
          </Button>

          {/* Logo */}
          <Navbar.Brand as={Link} to="/" className="me-4 d-flex align-items-center">
            <div className="logo-icon bg-brown rounded-circle d-flex align-items-center justify-content-center me-2"
              style={{ width: 32, height: 32 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" />
                <path d="M2 17L12 22L22 17" />
                <path d="M2 12L12 17L22 12" />
              </svg>
            </div>
            <span className="fw-bold text-brown d-none d-md-inline" style={{ fontSize: '1.5rem' }}>
              DisCo
            </span>
          </Navbar.Brand>

          {/* Desktop Navigation */}
          {/* <Nav className="d-none d-md-flex align-items-center">
            {navLinks.map((link) => (
              <Nav.Link 
                key={link.path}
                as={Link}
                to={link.path}
                className={`px-3 py-2 mx-1 rounded ${location.pathname === link.path ? 'active-nav' : 'text-muted'}`}
              >
                <div className="d-flex flex-column align-items-center">
                  {link.icon}
                  <small className="mt-1">{link.label}</small>
                </div>
              </Nav.Link>
            ))}
          </Nav> */}
        </div>

        {/* Center: Search Bar */}
        <div className="flex-grow-1 mx-md-4" style={{ maxWidth: 680 }}>
          <Form onSubmit={handleSearch} className="w-100">
            <InputGroup className="search-bar">
              <InputGroup.Text className="bg-white border-end-0 ps-3">
                <Search size={18} className="text-muted" />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search Community..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-start-0 py-2"
                style={{ fontSize: '0.9rem' }}
              />
            </InputGroup>
          </Form>
        </div>

        {isAuthenticated && (user?.role === 'ADMIN' || user?.role === 'ROLE_ADMIN') && (
          <Button
            as={Link}
            to="/admin"
            variant="brown"
            className="d-none d-md-flex align-items-center me-3 px-3"
          >
            <ShieldCheck size={18} className="me-2" />
            <span>Admin</span>
          </Button>
        )}

        {/* Right Section: User Actions */}
        <div className="d-flex align-items-center">
          {/* Create Post Button */}
          <Button
            variant="brown"
            className="d-none d-md-flex align-items-center me-3 px-3"
            as={Link}
            to="/create-post"
          >
            <PlusCircle size={18} className="me-2" />
            <span>Create</span>
          </Button>

          {/* Notifications */}
          <Dropdown align="end" className="me-3">
            <Dropdown.Toggle variant="link" className="position-relative p-1 text-dark">
              <Bell size={22} />
              {unreadNotifications > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 end-0"
                  style={{ fontSize: '0.6rem', transform: 'translate(25%, -25%)' }}
                >
                  {unreadNotifications}
                </Badge>
              )}
            </Dropdown.Toggle>
            <Dropdown.Menu className="dropdown-notifications">
              <Dropdown.Header className="d-flex justify-content-between align-items-center">
                <span className="fw-bold">Notifications</span>
                {unreadNotifications > 0 && (
                  <Button variant="link" size="sm" className="p-0">
                    Mark all as read
                  </Button>
                )}
              </Dropdown.Header>
              <Dropdown.Divider />
              {notifications.slice(0, 4).map(notification => (
                <Dropdown.Item key={notification.id} className={`py-2 ${!notification.read ? 'bg-light-brown' : ''}`}>
                  <div className="d-flex align-items-start">
                    <div className={`notification-icon me-2 ${notification.type}`}>
                      {notification.type === 'upvote' && '⬆️'}
                      {notification.type === 'comment' && '💬'}
                      {notification.type === 'award' && '🏆'}
                    </div>
                    <div className="flex-grow-1">
                      <small className="d-block">
                        <strong>u/{notification.user}</strong> {notification.content}
                      </small>
                      <small className="text-muted">{notification.time}</small>
                    </div>
                  </div>
                </Dropdown.Item>
              ))}
              <Dropdown.Divider />
              {/* <Dropdown.Item as={Link} to="/notifications" className="text-center text-brown">
                View all notifications
              </Dropdown.Item> */}
            </Dropdown.Menu>
          </Dropdown>

          {/* Messages */}
          {/* <Button variant="link" className="position-relative p-1 text-dark me-3" as={Link} to="/messages">
            <MessageSquare size={22} />
            <Badge
              bg="primary"
              pill
              className="position-absolute top-0 end-0"
              style={{ fontSize: '0.6rem', transform: 'translate(25%, -25%)' }}
            >
              3
            </Badge>
          </Button> */}

          {/* User Menu */}
          {isAuthenticated ? (
            <Dropdown align="end">
              <Dropdown.Toggle variant="link" className="d-flex align-items-center p-1 text-dark">
                <div className="d-flex align-items-center">
                  <Image
                    src={user?.avatarUrl ? `http://localhost:8080${user.avatarUrl}` : '/default-avatar.png'}
                    roundedCircle
                    width={32}
                    height={32}
                    className="border border-2 border-brown me-2"
                  />
                  <div className="d-none d-md-block text-start">
                    <div className="small fw-bold">{user?.username}</div>
                    <div className="small text-muted">{user?.karma?.toLocaleString()} karma</div>
                  </div>
                  <ChevronDown size={16} className="ms-1" />
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu className="dropdown-user">
                <Dropdown.Header>
                  <div className="text-center">
                    <Image
                      src={user?.avatarUrl ? `http://localhost:8080${user.avatarUrl}` : '/default-avatar.png'}
                      roundedCircle
                      width={64}
                      height={64}
                      className="border border-3 border-brown mb-2"
                    />
                    <div className="fw-bold">u/{user?.username}</div>
                    <small className="text-muted">{user?.karma?.toLocaleString()} karma • {user?.cakeDay || '1y'}</small>
                  </div>
                </Dropdown.Header>
                <Dropdown.Divider />
                <Dropdown.Item as={Link} to={`/user/${user?.username}`}>
                  <User size={16} className="me-2" /> My Profile
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/saved">
                  💾 Saved Posts
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/history">
                  📜 History
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/settings">
                  ⚙️ Settings
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item as={Link} to="/create-community">
                  🏗️ Create Community
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/premium">
                  ⭐ Premium
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  👋 Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <div className="d-flex gap-2">
              <Button variant="outline-brown" as={Link} to="/login" className="px-3">
                Log In
              </Button>
              <Button variant="brown" as={Link} to="/register" className="px-3">
                Sign Up
              </Button>
            </div>
          )}
        </div>
      </Container>

      {/* Mobile Navigation Bar */}
      <div className="d-md-none border-top bg-white">
        <Container fluid>
          <Nav className="justify-content-around py-2">
            {/* {navLinks.map((link) => (
              <Nav.Link 
                key={link.path}
                as={Link}
                to={link.path}
                className="text-center px-2"
              >
                <div className="d-flex flex-column align-items-center">
                  <div className={`${location.pathname === link.path ? 'text-brown' : 'text-muted'}`}>
                    {link.icon}
                  </div>
                  <small className={`${location.pathname === link.path ? 'text-brown fw-bold' : 'text-muted'}`}>
                    {link.label}
                  </small>
                </div>
              </Nav.Link>
            ))} */}
            <Nav.Link as={Link} to="/submit" className="text-center px-2">
              <div className="d-flex flex-column align-items-center">
                <PlusCircle size={20} className="text-brown" />
                <small className="text-brown fw-bold">Create</small>
              </div>
            </Nav.Link>
          </Nav>
        </Container>
      </div>

      <style jsx="true">{`
        .navbar-reddit {
          height: 56px;
        }
        
        .logo-icon {
          background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
        }
        
        .text-brown {
          color: #8B4513 !important;
        }
        
        .bg-brown {
          background-color: #8B4513 !important;
        }
        
        .bg-light-brown {
          background-color: rgba(139, 69, 19, 0.05) !important;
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
        
        .btn-outline-brown {
          color: #8B4513;
          border-color: #8B4513;
        }
        
        .btn-outline-brown:hover {
          background-color: #8B4513;
          color: white;
        }
        
        .active-nav {
          background-color: rgba(139, 69, 19, 0.1);
          color: #8B4513 !important;
        }
        
        .search-bar {
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #dee2e6;
        }
        
        .search-bar:focus-within {
          border-color: #8B4513;
          box-shadow: 0 0 0 0.25rem rgba(139, 69, 19, 0.25);
        }
        
        .dropdown-notifications {
          width: 320px;
          max-height: 400px;
          overflow-y: auto;
        }
        
        .dropdown-user {
          min-width: 280px;
        }
        
        .notification-icon.upvote {
          color: #ff4500;
        }
        
        .notification-icon.comment {
          color: #0079d3;
        }
        
        .notification-icon.award {
          color: #ffd700;
        }
      `}</style>
    </Navbar>
  )
}

export default Header