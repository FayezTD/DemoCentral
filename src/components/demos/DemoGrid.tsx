// src/components/demos/DemoGrid.tsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Demo } from '../../types';
import DemoCard from './DemoCard';

interface DemoGridProps {
  demos: Demo[];
}

const DemoGrid: React.FC<DemoGridProps> = ({ demos }) => (
  <Container>
    <Row>
      {demos.map((demo) => (
        <Col key={demo.id} lg={4} md={6} sm={12} className="mb-4 d-flex">
          <DemoCard demo={demo} />
        </Col>
      ))}
    </Row>
  </Container>
);

export default DemoGrid;
