import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Captcha from '@/components/common/Captcha';
import './LoginPage.css';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaValue, setCaptchaValue] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCaptchaVerify = (isValid: boolean, value: string) => {
    setCaptchaVerified(isValid);
    setCaptchaValue(value);
    if (isValid) {
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    if (!captchaVerified) {
      setError('Please complete CAPTCHA verification first!');
      return;
    }

    setIsLoading(true);

    try {
      const response = await login({
        email,
        password,
        captcha: captchaValue,
      });

      if (response.success) {
        // Small delay for better UX
        setTimeout(() => {
          navigate('/');
        }, 500);
      } else {
        setError(response.message);
        setCaptchaVerified(false);
      }
    } catch (err: any) {
      console.error('Login submit error:', err);
      setError(err.message || 'An error occurred during login. Please try again.');
      setCaptchaVerified(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Container fluid className="h-100">
        <Row className="h-100 align-items-center justify-content-center">
          <Col lg={5} md={6} className="login-left-panel">
            <div className="welcome-section">
              <img
                src="https://thirdeyedata.ai/wp-content/uploads/2023/06/ThirdEye-Data-Logo.png"
                alt="ThirdEye Logo"
                className="logo-image"
              />
              <h1 className="welcome-title">
                Welcome to ThirdEye Data's<br />AI Solutions Demo Central
              </h1>
              <p className="welcome-description">
                Explore our comprehensive AI Solutions Demo Central featuring cutting-edge artificial
                intelligence applications. Experience the power of machine learning, computer vision,
                NLP, and predictive analytics designed for real-world business transformations and
                digital innovation.
              </p>
            </div>
          </Col>

          <Col lg={5} md={6} className="login-right-panel">
            <div className="login-form-container">
              <h2 className="login-title">USER LOGIN</h2>
              <p className="login-subtitle">Access your AI solutions portal</p>

              {error && (
                <Alert variant="danger" dismissible onClose={() => setError('')}>
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                </Form.Group>

                <Captcha onVerify={handleCaptchaVerify} verified={captchaVerified} />

                <Button
                  type="submit"
                  variant="success"
                  className="w-100 mt-4 login-button"
                  disabled={!captchaVerified || isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Logging in...
                    </>
                  ) : (
                    'LOGIN'
                  )}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>

      <div className="login-footer">
        <p>© 2025 ThirdEye Data AI Solutions. All rights reserved.</p>
      </div>
    </div>
  );
};

export default LoginPage;
