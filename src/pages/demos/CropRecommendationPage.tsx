import React from 'react';
import { ListGroup } from 'react-bootstrap';
import DemoPageLayout from '../../components/layout/DemoPageLayout';

const CropRecommendationPage: React.FC = () => {
  const pageData = {
    title: "AI-Powered Crop Recommendation",
    icon: "🌾",
    category: "Precision Agriculture",
    description: "Leverages AI to recommend the most suitable crop based on soil and climate conditions.",
    demoUrl: "YOUR_URL_HERE",
    overview: <p>This solution analyzes soil parameters (N, P, K, pH) and weather factors (temperature, humidity, rainfall) to provide data-driven crop suggestions. Our prototype, using a Random Forest model, achieves ~99% accuracy, ensuring higher yields and optimized resource use.</p>,
    businessProblems: (
      <ListGroup variant="flush">
        <ListGroup.Item className="problem-item">Uniform farming practices waste water, fertilizers, and pesticides.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Farmers lack real-time, data-backed guidance on crop cultivation.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Inconsistent yields due to varying soil and climate conditions.</ListGroup.Item>
      </ListGroup>
    ),
    ourSolution: <p>An AI recommendation engine that accepts soil/climate data and predicts the best crop choice with high accuracy, enabling Variable Rate Application (VRA) and sustainable farming.</p>,
    keyFeatures: ["Analyzes N, P, K, pH, and weather data", "High-accuracy Random Forest model", "Enables Variable Rate Application (VRA)", "Easy-to-use interface"],
    coreBenefits: ["Improved crop yield", "Optimized resource use (water, fertilizer)", "Increased cost efficiency", "Promotes sustainability"],
  };
  return <DemoPageLayout {...pageData}>
    <h5 className="sidebar-subtitle">Key Features</h5>
    <ListGroup variant="flush" className="mb-4">{pageData.keyFeatures.map((f, i) => <ListGroup.Item key={i} className="sidebar-list-item">✓ {f}</ListGroup.Item>)}</ListGroup>
    <h5 className="sidebar-subtitle">Value Proposition</h5>
    <ListGroup variant="flush">{pageData.coreBenefits.map((b, i) => <ListGroup.Item key={i} className="sidebar-list-item">⭐ {b}</ListGroup.Item>)}</ListGroup>
  </DemoPageLayout>;
};
export default CropRecommendationPage;
