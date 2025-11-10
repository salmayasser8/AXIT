import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-content">
            <h1 className="hero-title animate-fade-in">
              Discover Natural Healing
            </h1>
            <p className="hero-subtitle animate-fade-in-delay">
              Experience the power of alternative medicine for holistic wellness and natural healing
            </p>
            <div className="hero-buttons animate-fade-in-delay-2">
              <Button 
                variant="primary" 
                size="lg" 
                className="me-3 mb-3"
                onClick={scrollToContact}
              >
                Get Started
              </Button>
              <Button 
                variant="outline-light" 
                size="lg" 
                className="mb-3"
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
          </Col>
          <Col lg={6} className="hero-image-col">
            <div className="hero-image-wrapper animate-slide-in">
              <div className="hero-image-placeholder">
                <span className="hero-icon">🌿</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
