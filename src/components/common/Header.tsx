import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import './Header.css';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <Navbar bg="white" expand="lg" className="header-navbar shadow-sm">
      <Container>
        <Navbar.Brand href="/" className="brand-section">
          <img
            src="https://thirdeyedata.ai/wp-content/uploads/2023/06/ThirdEye-Data-Logo.png"
            alt="ThirdEye Logo"
            className="header-logo"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="/" className="nav-link-custom">
              Dashboard
            </Nav.Link>
            <div className="user-info">
              <span className="user-email">{user?.email}</span>
            </div>
            <Button variant="outline-danger" onClick={handleLogout} className="logout-button">
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
