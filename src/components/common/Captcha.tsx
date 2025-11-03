import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { generateCaptcha } from '@/utils/helpers';

interface CaptchaProps {
  onVerify: (isValid: boolean, captchaValue: string) => void;
  verified: boolean;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify, verified }) => {
  const [captchaText, setCaptchaText] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    refreshCaptcha();
  }, []);

  const refreshCaptcha = () => {
    const newCaptcha = generateCaptcha();
    setCaptchaText(newCaptcha);
    setInputValue('');
    setError('');
    onVerify(false, '');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setError('');

    if (value === captchaText) {
      onVerify(true, value);
    } else if (value.length >= 6) {
      setError('Incorrect CAPTCHA. Please match exact case and characters.');
      onVerify(false, value);
    } else {
      onVerify(false, value);
    }
  };

  const renderCaptchaImage = () => {
    const colors = ['#1e293b', '#2c3e50', '#e74c3c', '#8e44ad', '#2980b9', '#27ae60'];
    
    return (
      <div
        style={{
          background: 'linear-gradient(45deg, #f0f9ff, #e8f5e8)',
          border: '2px solid #7cb342',
          borderRadius: '8px',
          padding: '1rem',
          textAlign: 'center',
          margin: '1rem 0',
          fontFamily: 'Arial Black, Courier New, monospace',
          letterSpacing: '6px',
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#1e293b',
          position: 'relative',
          overflow: 'hidden',
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(124, 179, 66, 0.1) 2px, rgba(124, 179, 66, 0.1) 4px)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          {captchaText.split('').map((char, index) => {
            const color = colors[Math.floor(Math.random() * colors.length)];
            const rotation = Math.floor(Math.random() * 30) - 15;
            return (
              <span
                key={index}
                style={{
                  color,
                  transform: `rotate(${rotation}deg)`,
                  display: 'inline-block',
                  margin: '0 3px',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="captcha-container">
      <Form.Label className="fw-semibold">Security Verification</Form.Label>
      {renderCaptchaImage()}
      
      <Row>
        <Col xs={9}>
          <Form.Control
            type="text"
            placeholder="Enter the code above"
            value={inputValue}
            onChange={handleInputChange}
            maxLength={6}
            isInvalid={!!error}
            isValid={verified}
          />
          {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
          {verified && (
            <Form.Control.Feedback type="valid">
              CAPTCHA verified successfully!
            </Form.Control.Feedback>
          )}
        </Col>
        <Col xs={3}>
          <Button variant="outline-success" onClick={refreshCaptcha} className="w-100">
            Refresh
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default Captcha;
