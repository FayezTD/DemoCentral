import React from 'react';
import DemoPageLayout from '../../components/layout/DemoPageLayout';

const GenericDemoPage: React.FC = () => {
  const demoData = {
    title: "Demo Details Coming Soon",
    icon: "⚙️",
    category: "AI Solution",
    description: "Detailed information for this demo is currently being prepared and will be available shortly.",
    demoUrl: "#",
    overview: <p>We are working on bringing you a comprehensive look at this exciting AI solution. This page will soon be updated with in-depth details about its capabilities, features, and real-world impact. Please check back soon!</p>,
    businessProblems: ["Problem statements for this solution will be listed here."],
    ourSolution: ["Details about how our AI addresses these problems will be outlined here."],
    features: [],
    benefits: []
  };

  return <DemoPageLayout {...demoData} />;
};

export default GenericDemoPage;
