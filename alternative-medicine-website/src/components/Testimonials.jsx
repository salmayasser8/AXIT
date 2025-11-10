import React, { useState } from 'react';
import { Container, Row, Col, Carousel } from 'react-bootstrap';

function Testimonials() {
  const [index, setIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      condition: 'Chronic Pain',
      text: 'After years of struggling with chronic back pain, acupuncture and herbal medicine have given me my life back. I\'m now pain-free and more active than ever!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      condition: 'Stress & Anxiety',
      text: 'The combination of yoga therapy and Ayurvedic treatments has transformed my mental health. I feel calmer, more focused, and truly balanced.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      condition: 'Digestive Issues',
      text: 'Naturopathy helped me identify the root cause of my digestive problems. The natural remedies and dietary changes have made a huge difference.',
      rating: 5
    },
    {
      id: 4,
      name: 'David Thompson',
      condition: 'Insomnia',
      text: 'Homeopathy and meditation techniques have completely resolved my sleep issues. I now sleep soundly every night without any medication.',
      rating: 5
    }
  ];

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <section id="testimonials" className="testimonials-section py-5">
      <Container>
        <Row className="mb-5">
          <Col lg={12} className="text-center">
            <h2 className="section-title">What Our Patients Say</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">
              Real stories from real people
            </p>
          </Col>
        </Row>
        <Row>
          <Col lg={8} className="mx-auto">
            <Carousel 
              activeIndex={index} 
              onSelect={handleSelect}
              className="testimonial-carousel"
              indicators={true}
              controls={true}
            >
              {testimonials.map((testimonial) => (
                <Carousel.Item key={testimonial.id}>
                  <div className="testimonial-card">
                    <div className="testimonial-quote">"</div>
                    <p className="testimonial-text">{testimonial.text}</p>
                    <div className="testimonial-rating">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="star">⭐</span>
                      ))}
                    </div>
                    <h5 className="testimonial-name">{testimonial.name}</h5>
                    <p className="testimonial-condition">{testimonial.condition}</p>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Testimonials;
