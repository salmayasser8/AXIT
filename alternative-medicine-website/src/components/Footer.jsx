import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <Container>
        <Row className="py-5">
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <h4 className="footer-title">🌿 Alternative Medicine</h4>
            <p className="footer-text">
              Empowering natural healing and holistic wellness through time-tested 
              alternative medicine practices.
            </p>
            <div className="social-links">
              <a href="#facebook" className="social-link">📘</a>
              <a href="#twitter" className="social-link">🐦</a>
              <a href="#instagram" className="social-link">📷</a>
              <a href="#linkedin" className="social-link">💼</a>
            </div>
          </Col>
          <Col lg={2} md={6} className="mb-4 mb-lg-0">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#treatments">Treatments</a></li>
              <li><a href="#benefits">Benefits</a></li>
            </ul>
          </Col>
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <h5 className="footer-heading">Treatments</h5>
            <ul className="footer-links">
              <li><a href="#treatments">Ayurveda</a></li>
              <li><a href="#treatments">Homeopathy</a></li>
              <li><a href="#treatments">Acupuncture</a></li>
              <li><a href="#treatments">Herbal Medicine</a></li>
            </ul>
          </Col>
          <Col lg={3} md={6}>
            <h5 className="footer-heading">Contact</h5>
            <ul className="footer-contact">
              <li>📍 123 Wellness Street</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ info@alternativemedicine.com</li>
            </ul>
          </Col>
        </Row>
        <Row>
          <Col lg={12}>
            <div className="footer-bottom">
              <p className="mb-0">
                © {currentYear} Alternative Medicine. All rights reserved. | 
                <a href="#privacy"> Privacy Policy</a> | 
                <a href="#terms"> Terms of Service</a>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
