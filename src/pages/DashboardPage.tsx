// src/pages/DashboardPage.tsx
import React from 'react';
import { Container } from 'react-bootstrap';
import DemoGrid from '../components/demos/DemoGrid';
import { DEMOS_DATA } from '../utils/demosData';
import './DashboardPage.css';

const DashboardPage: React.FC = () => {
  return (
    <div className="dashboard-page">
      <div className="dashboard-hero">
        <Container>
          <div className="hero-content">
            <img
              src="https://thirdeyedata.ai/wp-content/uploads/2023/06/ThirdEye-Data-Logo.png"
              alt="ThirdEye Logo"
              className="hero-logo"
            />
            <h1 className="hero-title">AI Solutions Demo Central</h1>
            <p className="hero-subtitle">
              Explore cutting-edge AI applications across industries.
            </p>
          </div>
        </Container>
      </div>

      <Container className="demos-section">
        <h2 className="section-heading">Available Demonstrations</h2>
        <p className="section-subheading">
          Click any demo card below to explore its features, benefits, and launch the interactive experience.
        </p>
        <DemoGrid demos={DEMOS_DATA} /> {/* 👈 No more onViewDetails needed */}
      </Container>
    </div>
  );
};

export default DashboardPage;
