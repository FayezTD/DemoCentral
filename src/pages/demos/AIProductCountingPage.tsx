import React from 'react';
import { ListGroup } from 'react-bootstrap';
import DemoPageLayout from '../../components/layout/DemoPageLayout';
// import ProductCountingArch from '../../assets/images/product-counting-arch.png'; // Add your image here

const AIProductCountingPage: React.FC = () => {
  const pageData = {
    title: "AI for Product Counting",
    icon: "📦",
    category: "Logistics & Supply Chain",
    description: "AI-powered computer vision for accurate, automated product counting.",
    demoUrl: "YOUR_URL_HERE", // Replace with the actual URL
    // architectureDiagram: ProductCountingArch, // Uncomment when image is added
    overview: (
      <>
        <p>The Automated Object Detection & Counting System is an AI-powered solution that brings accuracy and transparency to logistics. Using advanced computer vision, it detects and counts products like bags, sacks, and boxes from video feeds, helping organizations verify quantities in real time, reduce manual effort, and minimize financial losses.</p>
      </>
    ),
    businessProblems: (
      <ListGroup variant="flush">
        <ListGroup.Item className="problem-item">Mismatch in dispatched vs. received quantities, leading to revenue leakage.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Slow, error-prone, and labor-intensive manual counting.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Lack of real-time visibility and a reliable audit trail.</ListGroup.Item>
      </ListGroup>
    ),
    ourSolution: (
      <>
        <p>Our system leverages AI to automatically detect, count, and verify products, providing:</p>
        <ListGroup variant="flush">
          <ListGroup.Item className="solution-item">Accurate, automated counts across diverse SKUs.</ListGroup.Item>
          <ListGroup.Item className="solution-item">A complete audit trail with visual evidence for full transparency.</ListGroup.Item>
          <ListGroup.Item className="solution-item">Seamless integration with ERP/WMS via REST APIs.</ListGroup.Item>
        </ListGroup>
      </>
    ),
    keyFeatures: ["Supports 200+ SKU types", "Works with images and video", "Real-time or post-event verification", "Audit-ready logs"],
    coreBenefits: ["95%+ detection accuracy", "Minimize inventory discrepancies", "Reduce manual effort by 80-90%", "Enhance accountability"],
  };

  return (
    <DemoPageLayout {...pageData}>
      <h5 className="sidebar-subtitle">Key Capabilities</h5>
      <ListGroup variant="flush" className="mb-4">
        {pageData.keyFeatures.map((item, index) => (<ListGroup.Item key={index} className="sidebar-list-item">✓ {item}</ListGroup.Item>))}
      </ListGroup>
      <h5 className="sidebar-subtitle">Value Proposition</h5>
      <ListGroup variant="flush">
        {pageData.coreBenefits.map((item, index) => (<ListGroup.Item key={index} className="sidebar-list-item">⭐ {item}</ListGroup.Item>))}
      </ListGroup>
    </DemoPageLayout>
  );
};
export default AIProductCountingPage;
