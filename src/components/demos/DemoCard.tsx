// src/components/demos/DemoCard.tsx
import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Demo } from '../../types';
import './DemoCard.css';

interface DemoCardProps {
  demo: Demo;
}

const DemoCard: React.FC<DemoCardProps> = ({ demo }) => (
  <Link to={`/demo/${demo.id}`} className="demo-card-link">
    <Card className="demo-card h-100">
      <Card.Body className="d-flex flex-column">
        <div className="demo-icon-large text-center mb-3">{demo.icon}</div>
        <Card.Title className="demo-card-title">{demo.title}</Card.Title>
        <Card.Text className="demo-card-description flex-grow-1">
          {demo.description}
        </Card.Text>
        <div className="mt-auto text-center">
          <span className="btn btn-success demo-card-button">
            View Details →
          </span>
        </div>
      </Card.Body>
    </Card>
  </Link>
);

export default DemoCard;
