import React from 'react';
import { Container } from 'react-bootstrap';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <Container>
        <p className="footer-text">
          © 2025 ThirdEye Data AI Solutions. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
