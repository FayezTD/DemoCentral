// src/components/demos/DemoDetail.tsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Demo } from '../../types';
import './DemoDetail.css'; // Make sure you have the beautiful CSS from before

const DemoDetail: React.FC<{ demo: Demo }> = ({ demo }) => {
  const navigate = useNavigate();

  const handleLaunchDemo = () => {
    window.open(demo.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="demo-detail-page">
      <Container>
        <Button
          variant="outline-success"
          className="mb-4 back-button"
          onClick={() => navigate('/')}
        >
          ← Back to Dashboard
        </Button>

        <div className="demo-detail-header">
          <div className="demo-header-icon">{demo.icon}</div>
          <h1 className="demo-detail-title">{demo.title}</h1>
          <p className="demo-detail-subtitle">{demo.description}</p>
          <Button
            variant="success"
            size="lg"
            className="hero-launch-button"
            onClick={handleLaunchDemo}
          >
            🚀 Launch Demo
          </Button>
        </div>
        
        {/* All the beautiful detail sections from the previous response go here */}
        <Row className="mt-5">
          <Col>
            <h4>Features</h4>
            <ul>{(demo.features || []).map((f, i) => <li key={i}>{f}</li>)}</ul>
            <h4>Benefits</h4>
            <ul>{(demo.benefits || []).map((b, i) => <li key={i}>{b}</li>)}</ul>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DemoDetail;
