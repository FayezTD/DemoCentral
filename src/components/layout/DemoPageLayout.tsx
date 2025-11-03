import React from 'react';
import { Container, Row, Col, Button, Card, Badge, ListGroup, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './DemoPageLayout.css'; // We will create this CSS file

interface DemoPageLayoutProps {
  title: string;
  icon: string;
  category?: string;
  description: string;
  overview: React.ReactNode;
  businessProblems: React.ReactNode;
  ourSolution: React.ReactNode;
  architectureDiagram?: string;
  demoUrl: string;
  children?: React.ReactNode; // For the sidebar content
}

const DemoPageLayout: React.FC<DemoPageLayoutProps> = ({
  title, icon, category, description, overview, businessProblems, ourSolution, architectureDiagram, demoUrl, children
}) => {
  const navigate = useNavigate();

  const handleLaunchDemo = () => {
    if (demoUrl && demoUrl !== '#') {
      window.open(demoUrl, '_blank', 'noopener,noreferrer');
    } else {
      alert('The interactive demo for this solution is coming soon!');
    }
  };

  return (
    <div className="demo-detail-page">
      <Container>
        <Button variant="outline-success" className="mb-4 back-button" onClick={() => navigate('/')}>
          ← Back to Demo Central
        </Button>

        <div className="demo-detail-header">
          <div className="demo-header-icon">{icon}</div>
          <h1 className="demo-detail-title">{title}</h1>
          {category && <Badge bg="light" text="dark" className="category-badge">{category}</Badge>}
          <p className="demo-detail-subtitle">{description}</p>
          <Button size="lg" className="hero-launch-button" onClick={handleLaunchDemo}>
            🚀 Launch Demo Now
          </Button>
        </div>

        <Row className="mt-5">
          <Col lg={8}>
            <Card className="detail-card mb-4">
              <Card.Body>
                <h3 className="section-title">📋 Overview</h3>
                <div className="detail-text">{overview}</div>
              </Card.Body>
            </Card>
            <Card className="detail-card mb-4">
              <Card.Body>
                <h3 className="section-title">🎯 The Business Problem</h3>
                <div className="problem-section">{businessProblems}</div>
              </Card.Body>
            </Card>
            <Card className="detail-card mb-4">
              <Card.Body>
                <h3 className="section-title">💡 Our AI Solution</h3>
                <div className="solution-section">{ourSolution}</div>
              </Card.Body>
            </Card>
            {architectureDiagram && (
              <Card className="detail-card mb-4">
                <Card.Body>
                  <h3 className="section-title">🏗️ High-Level Architecture</h3>
                  <div className="text-center p-3">
                    <Image src={architectureDiagram} alt={`${title} Architecture`} fluid rounded />
                    <p className="text-muted mt-2 fst-italic">Solution Architecture Diagram</p>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>
          <Col lg={4}>
            <Card className="sticky-card">
              <Card.Body>
                <h4 className="sidebar-title">At a Glance</h4>
                {children}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DemoPageLayout;
