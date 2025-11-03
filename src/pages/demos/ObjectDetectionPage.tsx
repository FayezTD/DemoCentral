import React from 'react';
import { ListGroup } from 'react-bootstrap';
import DemoPageLayout from '../../components/layout/DemoPageLayout';

const ObjectDetectionPage: React.FC = () => {
  const pageData = {
    title: "Object Detection & Quality Analysis",
    icon: "📷",
    category: "Manufacturing & QC",
    description: "A computer vision solution for real-time object detection and automated quality analysis.",
    demoUrl: "YOUR_URL_HERE",
    overview: <p>This system uses advanced YOLO-based deep learning models to identify multiple objects simultaneously from images or videos, highlight them with bounding boxes, and provide an automated quality score with confidence levels. It is critical for industries where accuracy and real-time detection are paramount.</p>,
    businessProblems: (
      <ListGroup variant="flush">
        <ListGroup.Item className="problem-item">Manual inspection is time-consuming, inconsistent, and prone to human error.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Difficult to detect moving objects on production lines without automation.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Lack of standardized quality metrics makes it hard to track compliance.</ListGroup.Item>
      </ListGroup>
    ),
    ourSolution: <p>Our system leverages YOLO models to automate detection and quality analysis in real time. It processes images and videos to generate metrics like object count, quality score, and confidence, ensuring faster inspections and greater accuracy.</p>,
    keyFeatures: ["Multi-Object Detection", "Real-Time Analysis", "Automated Quality Scoring", "Flexible Input (Image/Video)"],
    coreBenefits: ["70-80% reduction in manual inspection", ">90% detection accuracy", "Faster, more consistent quality control"],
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
export default ObjectDetectionPage;
