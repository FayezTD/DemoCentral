import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import AIProductCountingPage from './demos/AIProductCountingPage';
import ObjectDetectionPage from './demos/ObjectDetectionPage';
import CropManagementPage from './demos/CropManagementPage';
import CropRecommendationPage from './demos/CropRecommendationPage';
import AutomatedNursingPage from './demos/AutomatedNursingPage';
import GenericDemoPage from './demos/GenericDemoPage';

const demoComponentMap: { [key: string]: React.ComponentType } = {
  'bag-detection-system': AIProductCountingPage,
  'smart-vision-analytics': ObjectDetectionPage,
  'vegetation-index-analytics': CropManagementPage,
  'smart-crop-recommendation': CropRecommendationPage,
  'automated-nursing-system': AutomatedNursingPage,
};

const DemoDetailPage: React.FC = () => {
  const { demoId } = useParams<{ demoId: string }>();
  if (!demoId) return <Navigate to="/" replace />;
  const DemoComponent = demoComponentMap[demoId] || GenericDemoPage;
  return <DemoComponent />;
};
export default DemoDetailPage;
