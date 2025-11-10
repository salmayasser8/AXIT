import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Benefits() {
  const benefits = [
    {
      id: 1,
      icon: '🌟',
      title: 'Natural & Safe',
      description: 'Treatments use natural substances with minimal side effects'
    },
    {
      id: 2,
      icon: '🎯',
      title: 'Holistic Approach',
      description: 'Addresses root causes rather than just symptoms'
    },
    {
      id: 3,
      icon: '💪',
      title: 'Boosts Immunity',
      description: 'Strengthens the body\'s natural defense mechanisms'
    },
    {
      id: 4,
      icon: '🧠',
      title: 'Mind-Body Balance',
      description: 'Promotes mental, emotional, and physical well-being'
    },
    {
      id: 5,
      icon: '⚡',
      title: 'Preventive Care',
      description: 'Focuses on prevention rather than just treatment'
    },
    {
      id: 6,
      icon: '♻️',
      title: 'Sustainable',
      description: 'Eco-friendly practices that respect nature'
    }
  ];

  return (
    <section id="benefits" className="benefits-section py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={12} className="text-center">
            <h2 className="section-title">Why Choose Alternative Medicine?</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">
              Discover the advantages of natural healing
            </p>
          </Col>
        </Row>
        <Row>
          {benefits.map((benefit) => (
            <Col lg={4} md={6} className="mb-4" key={benefit.id}>
              <div className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">{benefit.icon}</span>
                </div>
                <h4 className="benefit-title">{benefit.title}</h4>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Benefits;
