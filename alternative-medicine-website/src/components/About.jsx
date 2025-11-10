import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function About() {
  return (
    <section id="about" className="about-section py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={12} className="text-center">
            <h2 className="section-title">About Alternative Medicine</h2>
            <div className="title-underline"></div>
          </Col>
        </Row>
        <Row className="align-items-center">
          <Col lg={6} className="mb-4 mb-lg-0">
            <div className="about-image-wrapper">
              <div className="about-image-placeholder">
                <span className="about-icon">🧘‍♀️</span>
              </div>
            </div>
          </Col>
          <Col lg={6}>
            <div className="about-content">
              <h3 className="about-subtitle">Holistic Approach to Wellness</h3>
              <p className="about-text">
                Alternative medicine encompasses a wide range of healing practices that focus on 
                treating the whole person - mind, body, and spirit. Unlike conventional medicine, 
                which often targets specific symptoms, alternative therapies aim to address the 
                root causes of illness and promote overall well-being.
              </p>
              <p className="about-text">
                Our approach combines ancient wisdom with modern understanding to provide safe, 
                effective, and natural healing solutions. We believe in empowering individuals 
                to take control of their health through natural remedies, lifestyle changes, 
                and preventive care.
              </p>
              <div className="about-stats mt-4">
                <Row>
                  <Col md={4} className="text-center mb-3">
                    <div className="stat-box">
                      <h4 className="stat-number">15+</h4>
                      <p className="stat-label">Years Experience</p>
                    </div>
                  </Col>
                  <Col md={4} className="text-center mb-3">
                    <div className="stat-box">
                      <h4 className="stat-number">5000+</h4>
                      <p className="stat-label">Happy Patients</p>
                    </div>
                  </Col>
                  <Col md={4} className="text-center mb-3">
                    <div className="stat-box">
                      <h4 className="stat-number">98%</h4>
                      <p className="stat-label">Success Rate</p>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
