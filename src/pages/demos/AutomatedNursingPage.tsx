import React from 'react';
import { ListGroup } from 'react-bootstrap';
import DemoPageLayout from '../../components/layout/DemoPageLayout';

const AutomatedNursingPage: React.FC = () => {
  const pageData = {
    title: "Automated Nursing Roster Management",
    icon: "💊",
    category: "Healthcare Automation",
    description: "An AI-powered system that automates nurse shift scheduling and patient-bed allocation.",
    demoUrl: "YOUR_URL_HERE",
    overview: <p>This system integrates with Hospital Information Systems (HIS) and HRMS to ensure optimized staffing, improved patient care, and reduced administrative workload. It provides a web dashboard for administrators and a mobile app for nurses, enabling end-to-end roster automation and real-time notifications.</p>,
    businessProblems: (
      <ListGroup variant="flush">
        <ListGroup.Item className="problem-item">Manual scheduling is time-consuming and error-prone.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Difficulty aligning nurse specialties with patient needs in critical departments.</ListGroup.Item>
        <ListGroup.Item className="problem-item">Lack of real-time visibility for administrators and nurses.</ListGroup.Item>
      </ListGroup>
    ),
    ourSolution: <p>A smart, real-time scheduling platform that automatically creates optimized rosters, assigns nurses to beds, and instantly notifies staff of updates. This digitizes the entire process, reduces errors, and improves operational efficiency.</p>,
    keyFeatures: ["Automated Shift Scheduling", "Real-Time Bed-to-Nurse Mapping", "Roster Generation (Daily/Weekly/Monthly)", "Push Notifications"],
    coreBenefits: ["70-80% reduction in manual scheduling effort", "Instant updates on patient discharge", "Reduced human error in critical staffing", "Improved patient care"],
  };
  return <DemoPageLayout {...pageData}>
    <h5 className="sidebar-subtitle">Key Capabilities</h5>
    <ListGroup variant="flush" className="mb-4">{pageData.keyFeatures.map((f, i) => <ListGroup.Item key={i} className="sidebar-list-item">✓ {f}</ListGroup.Item>)}</ListGroup>
    <h5 className="sidebar-subtitle">Value Proposition</h5>
    <ListGroup variant="flush">{pageData.coreBenefits.map((b, i) => <ListGroup.Item key={i} className="sidebar-list-item">⭐ {b}</ListGroup.Item>)}</ListGroup>
  </DemoPageLayout>;
};
export default AutomatedNursingPage;
