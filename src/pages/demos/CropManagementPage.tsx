import React from 'react';
import { ListGroup } from 'react-bootstrap';
import DemoPageLayout from '../../components/layout/DemoPageLayout';

const CropManagementPage: React.FC = () => {
  const pageData = {
    title: "Crop Management with Satellite Imagery",
    icon: "🛰️",
    category: "Remote Sensing & AgriTech",
    description: "Uses satellite imagery and AI to monitor crop health and detect stress factors.",
    demoUrl: "YOUR_URL_HERE",
    overview: <p>This system analyzes multispectral satellite images (RGB, NIR, SWIR) to generate vegetation indices like NDVI and EVI. This allows farmers to assess crop conditions across vast farmlands, enabling data-driven decisions on irrigation, fertilization, and harvesting to improve yields and promote sustainability.</p>,
    businessProblems: (
      <ListGroup variant="flush">
        <ListGroup.Item className="problem-item">Manual crop monitoring is labor-intensive and not scalable.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Early crop stress signals are often missed, leading to yield loss.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Inefficient resource allocation increases costs and environmental impact.</ListGroup.Item>
      </ListGroup>
    ),
    ourSolution: <p>The system automates crop monitoring by computing vegetation indices from satellite images. It generates crop health reports, zoning maps of healthy vs. stressed areas, and provides actionable recommendations for precision farming.</p>,
    keyFeatures: ["Multi-band Image Analysis (RGB, NIR, SWIR)", "Computes NDVI, EVI, NDWI", "Generates real-time crop health reports", "Zoning & Classification for targeted intervention"],
    coreBenefits: ["Reduce manual inspections by 70-80%", "Objective, data-driven crop health assessment", "Monitor thousands of hectares efficiently", "Conserve resources and increase profitability"],
  };
  return <DemoPageLayout {...pageData}>
    <h5 className="sidebar-subtitle">Key Capabilities</h5>
    <ListGroup variant="flush" className="mb-4">{pageData.keyFeatures.map((f, i) => <ListGroup.Item key={i} className="sidebar-list-item">✓ {f}</ListGroup.Item>)}</ListGroup>
    <h5 className="sidebar-subtitle">Value Proposition</h5>
    <ListGroup variant="flush">{pageData.coreBenefits.map((b, i) => <ListGroup.Item key={i} className="sidebar-list-item">⭐ {b}</ListGroup.Item>)}</ListGroup>
  </DemoPageLayout>;
};
export default CropManagementPage;
