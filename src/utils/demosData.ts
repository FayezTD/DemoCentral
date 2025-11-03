import { Demo } from '@/types';
import {
  BASE_URL,
  VISION_PORT,
  LOYALTY_PORT,
  NURSING_PORT,
  CROP_PORT,
  VEGETATION_PORT,
  BAG_DETECTION_PORT,
  HEALTHCARE_URL,
  MAINTENANCE_URL,
  FRAUD_URL,
  ANALYTICS_URL,
} from './constants';

// --- THE FULL DEMO DATA OBJECTS ---
export const DEMOS_DATA: Demo[] = [
  {
    id: 'smart-vision-analytics',
    icon: '📷',
    title: 'Smart Vision Analytics',
    description: 'Advanced computer vision for real-time object detection and quality analysis in manufacturing, security, and logistics.',
    detailedDescription: 'Leverage state-of-the-art CNN models to achieve 98%+ accuracy in real-time object detection and classification for manufacturing, retail, and security applications.',
    url: `${BASE_URL}:${VISION_PORT}`,
    buttonText: 'Launch Vision Analytics',
    category: 'Computer Vision',
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'YOLOv8', 'Streamlit'],
    features: [
      'Real-time object detection and quality scoring',
      'Automated defect and anomaly detection',
      'Multi-camera/image upload',
      'Integration-ready API',
      'Custom model training'
    ],
    benefits: [
      'Reduce manual inspection effort by 85%',
      'High accuracy and speed',
      'Faster anomaly alerts',
      'Scalable for many lines/sites'
    ],
    statistics: [
      { label: 'Accuracy Rate', value: '98%+' },
      { label: 'Processing Speed', value: 'up to 30 FPS' },
      { label: 'Manual Effort Saved', value: '85%' },
    ],
  },

  {
    id: 'automated-nursing-system',
    icon: '💊',
    title: 'Automated Nursing System',
    description: 'AI-powered platform for nurse scheduling, bed allocation, and patient safety in hospitals.',
    detailedDescription: 'Automate nurse shift/roster management and patient bed assignment to optimize workflows, reduce errors, and improve healthcare efficiency.',
    url: `${BASE_URL}:${NURSING_PORT}`,
    buttonText: 'Launch Nursing System',
    category: 'Healthcare Automation',
    technologies: ['Python', 'ML', 'Scheduling Algorithms', 'PostgreSQL', 'Streamlit'],
    features: [
      'Automated real-time nurse scheduling',
      'Bed-to-nurse allocation',
      'Shift swap and leave management',
      'Roster visibility and mobile app',
      'Push notifications'
    ],
    benefits: [
      'Reduce manual scheduling by 70%',
      'Fewer errors and conflicts',
      'Staff get instant updates',
      'Support for large hospitals'
    ],
    statistics: [
      { label: 'Error Reduction', value: '80%' },
      { label: 'Efficiency Gain', value: '40%' },
    ],
  },

  {
    id: 'smart-crop-recommendation',
    icon: '🌾',
    title: 'Smart Crop Recommendation',
    description: 'AI-driven precision agriculture system that recommends the best crop for your field based on soil and weather data.',
    detailedDescription: 'Uses soil NPK data and climate patterns to help farmers maximize yields and promote sustainable farming practices.',
    url: `${BASE_URL}:${CROP_PORT}`,
    buttonText: 'Launch Crop Recommendation',
    category: 'AgriTech',
    technologies: ['Python', 'Random Forest', 'Streamlit'],
    features: [
      'Soil and weather parameter analysis',
      'Precision crop recommendation',
      'Historical yield modeling',
      'Simple user input / upload',
      'Result dashboard & charts'
    ],
    benefits: [
      'Improves yields by 25%',
      'Reduces input waste',
      'Boosts farmer income',
      'Sustainable best practices'
    ],
    statistics: [
      { label: 'Yield Improvement', value: '25%' },
      { label: 'Model Accuracy', value: '92%' },
    ],
  },

  {
    id: 'vegetation-index-analytics',
    icon: '🛰️',
    title: 'Vegetation Index Analytics',
    description: 'Satellite and drone imagery analysis for field-level NDVI, crop stress, and yield forecasting.',
    detailedDescription: 'Processes remote sensing imagery to calculate vegetation indices, enabling wide-area monitoring and real-time agricultural insights.',
    url: `${BASE_URL}:${VEGETATION_PORT}`,
    buttonText: 'Launch Vegetation Analytics',
    category: 'Remote Sensing',
    technologies: ['Python', 'OpenCV', 'Remote Sensing', 'GIS', 'Streamlit'],
    features: [
      'NDVI, EVI, and custom index calculation',
      'Automated health/stress mapping',
      'Yield prediction tools',
      'Multi-temporal analysis'
    ],
    benefits: [
      'Covers 100K+ acres efficiently',
      'Early stress alerts',
      'Reduces manual scouting effort',
      'Improves input ROI'
    ],
    statistics: [
      { label: 'Field Coverage', value: '100K+ acres' },
      { label: 'Detection Accuracy', value: '94%' },
    ],
  },

  {
    id: 'bag-detection-system',
    icon: '🔒',
    title: 'Bag Detection System',
    description: 'Real-time computer vision system for security bag/object detection and people monitoring.',
    detailedDescription: 'Detects bags, unattended objects, and suspicious behavior in crowded public venues, stations, or secure areas using YOLOv8 and Deep Learning.',
    url: `${BASE_URL}:${BAG_DETECTION_PORT}`,
    buttonText: 'Launch Bag Detection',
    category: 'Security & Surveillance',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Deep Learning', 'Streamlit'],
    features: [
      'Abandoned bag and object detection',
      'Multi-camera video integration',
      'Automated security alerts',
      'Analytics dashboard'
    ],
    benefits: [
      'Enhance safety for thousands',
      'Reduce human surveillance load',
      'Detect incidents faster',
      'Supports 24/7 monitoring'
    ],
    statistics: [
      { label: 'Detection Speed', value: '<1s' },
      { label: 'Accuracy', value: '96%' },
      { label: 'Monitors', value: '100+ feeds' },
    ],
  },

  // --- Other demo definitions remain as templates, use GenericDemoPage ---
  {
    id: 'intelligent-loyalty-assistant',
    icon: '😊',
    title: 'Intelligent Loyalty Assistant',
    description: 'Conversational AI for customer loyalty programs.',
    detailedDescription: '',
    url: `${BASE_URL}:${LOYALTY_PORT}`,
    buttonText: 'Launch Loyalty Assistant',
    category: 'NLP & Conversational AI',
    features: [],
    benefits: [],
    statistics: [],
    technologies: [],
  },
  // ... (Healthcare, Maintenance, Fraud, etc. as in your file)
];
