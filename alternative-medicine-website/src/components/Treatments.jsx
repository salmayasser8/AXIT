import React, { useState } from 'react';
import { Container, Row, Col, Card, Modal, Button } from 'react-bootstrap';

function Treatments() {
  const [showModal, setShowModal] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  const treatments = [
    {
      id: 1,
      icon: '🌿',
      title: 'Ayurveda',
      description: 'Ancient Indian system of medicine focusing on balance and natural healing',
      details: 'Ayurveda is a 5,000-year-old system of natural healing that has its origins in the Vedic culture of India. It emphasizes the balance of three fundamental energies (doshas) in the body: Vata, Pitta, and Kapha. Treatment includes herbal remedies, dietary changes, yoga, and meditation.'
    },
    {
      id: 2,
      icon: '💊',
      title: 'Homeopathy',
      description: 'Natural remedies that stimulate the body\'s self-healing abilities',
      details: 'Homeopathy is based on the principle of "like cures like" - using highly diluted substances to trigger the body\'s natural healing response. It treats the individual as a whole, considering physical, mental, and emotional symptoms to find the most suitable remedy.'
    },
    {
      id: 3,
      icon: '📍',
      title: 'Acupuncture',
      description: 'Traditional Chinese therapy using fine needles to restore energy flow',
      details: 'Acupuncture involves inserting thin needles into specific points on the body to balance the flow of energy (Qi). It\'s effective for pain management, stress relief, digestive issues, and many other conditions. The practice has been refined over thousands of years.'
    },
    {
      id: 4,
      icon: '🌱',
      title: 'Herbal Medicine',
      description: 'Plant-based remedies for various health conditions',
      details: 'Herbal medicine uses plants and plant extracts to treat illness and promote health. Different parts of plants - leaves, roots, flowers, and seeds - contain active compounds that can have therapeutic effects. This practice is found in cultures worldwide.'
    },
    {
      id: 5,
      icon: '🧘',
      title: 'Yoga Therapy',
      description: 'Mind-body practice combining postures, breathing, and meditation',
      details: 'Yoga therapy adapts yoga practices to help individuals with health challenges. It combines physical postures, breathing exercises, meditation, and relaxation techniques to improve physical and mental well-being, reduce stress, and enhance overall quality of life.'
    },
    {
      id: 6,
      icon: '🍃',
      title: 'Naturopathy',
      description: 'Holistic approach using natural therapies and lifestyle modifications',
      details: 'Naturopathy focuses on the body\'s inherent ability to heal itself. Practitioners use a combination of nutrition, herbal medicine, physical therapies, and lifestyle counseling to treat the root cause of illness and promote optimal health naturally.'
    }
  ];

  const handleCardClick = (treatment) => {
    setSelectedTreatment(treatment);
    setShowModal(true);
  };

  return (
    <section id="treatments" className="treatments-section py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={12} className="text-center">
            <h2 className="section-title">Our Treatments</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">
              Explore our range of natural healing therapies
            </p>
          </Col>
        </Row>
        <Row>
          {treatments.map((treatment) => (
            <Col lg={4} md={6} className="mb-4" key={treatment.id}>
              <Card 
                className="treatment-card h-100"
                onClick={() => handleCardClick(treatment)}
              >
                <Card.Body className="text-center">
                  <div className="treatment-icon">{treatment.icon}</div>
                  <Card.Title className="treatment-title">{treatment.title}</Card.Title>
                  <Card.Text className="treatment-description">
                    {treatment.description}
                  </Card.Text>
                  <Button variant="link" className="learn-more-btn">
                    Learn More →
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <span className="me-2">{selectedTreatment?.icon}</span>
            {selectedTreatment?.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{selectedTreatment?.details}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              setShowModal(false);
              document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Consultation
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  );
}

export default Treatments;
