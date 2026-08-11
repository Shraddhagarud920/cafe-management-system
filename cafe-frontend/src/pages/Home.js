import React from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import DashboardMetrics from '../components/DashboardMetrics';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#F9F5F0', minHeight: '100vh', fontFamily: "'Playfair Display', serif" }}>
      
      {/* Artisanal Cafe Deep Amber & Espresso Hero Section */}
      <div 
        className="position-relative text-white overflow-hidden d-flex align-items-center mb-5 shadow-sm"
        style={{ 
          background: 'linear-gradient(145deg, rgba(30, 20, 15, 0.95) 0%, rgba(58, 39, 29, 0.85) 100%), url("https://unsplash.com") no-repeat center center',
          backgroundSize: 'cover',
          minHeight: '520px',
          borderRadius: '0 0 50px 50px'
        }}
      >
        {/* Ambient Coffee Warm Flare Glow */}
        <div style={{
          position: 'absolute', width: '350px', height: '350px', background: '#D4A373', 
          filter: 'blur(160px)', top: '-60px', right: '-40px', opacity: 0.2, borderRadius: '50%'
        }} />

        <Container className="position-relative z-1 py-5">
          <Row className="align-items-center">
            <Col lg={7} className="text-start">
              <Badge style={{ backgroundColor: '#D4A373', color: '#1E140F' }} className="px-3 py-2 rounded-pill fw-bold mb-3 text-uppercase tracking-wider shadow-sm">
                ☕ Fine-Brewed Microservices
              </Badge>
              <h1 className="display-3 fw-bold mb-3 tracking-tight text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                The Perfect Blend of <br /><span style={{ color: '#D4A373', fontStyle: 'italic' }}>Coffee & Architecture</span>
              </h1>
              <p className="fs-5 mb-4 text-light fw-light opacity-90" style={{ maxWidth: '600px', fontFamily: "'Poppins', sans-serif" }}>
                Welcome to Shraddha Garud's Cafe Portal. Managing live culinary requests through high-speed decoupled clusters, Spring Cloud OpenFeign, and real-time frontend syncing.
              </p>
              <div className="d-flex gap-3">
                <Button 
                  size="lg" 
                  className="fw-bold px-4 py-3 border-0 text-dark shadow"
                  style={{ backgroundColor: '#D4A373', borderRadius: '12px', transition: 'all 0.3s ease' }}
                  onClick={() => navigate('/admin')}
                >
                  Enter Barista Desk 🚀
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  className="fw-bold px-4 py-3 border-2"
                  style={{ borderRadius: '12px', transition: 'all 0.3s ease' }}
                  onClick={() => document.getElementById('menu-cluster').scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Topology
                </Button>
              </div>
            </Col>
            <Col lg={5} className="d-none d-lg-flex justify-content-center">
              <div 
                className="p-3 shadow-lg"
                style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', borderRadius: '30px', border: '1px solid rgba(212, 163, 115, 0.2)' }}
              >
                <img 
                  src="https://unsplash.com" 
                  alt="Cafe Vibe" 
                  className="img-fluid rounded-4"
                  style={{ maxWidth: '310px', height: '390px', objectFit: 'cover' }}
                />
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      {/* Matte-Cream Dashboard Sync Wrapper Component */}
      <Container className="my-5 position-relative" style={{ marginTop: '-50px !important', zIndex: 10 }}>
        <div className="p-4 p-md-5 rounded-4 shadow-sm border" style={{ backgroundColor: '#ffffff', borderColor: '#E6DFD5' }}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
            <div>
              <h3 className="fw-bold mb-1" style={{ color: '#1E140F', letterSpacing: '-0.5px' }}>📋 Live House Roastery Analytics</h3>
              <p className="text-muted small mb-0" style={{ fontFamily: "'Poppins', sans-serif" }}>Real-time service data pipeline broadcasting port diagnostics automatically.</p>
            </div>
            <div className="d-flex align-items-center mt-3 mt-md-0">
              <span className="position-relative d-inline-flex me-2">
                <span className="position-absolute top-50 start-50 translate-middle p-2 bg-success rounded-circle animate-ping" style={{ opacity: 0.65 }}></span>
                <span className="p-1 bg-success rounded-circle"></span>
              </span>
              <span className="text-success small fw-bold text-uppercase tracking-wider" style={{ fontFamily: "'Poppins', sans-serif" }}>Cafe Pipeline Online</span>
            </div>
          </div>
          <DashboardMetrics />
        </div>
      </Container>

      {/* Specialty Cluster Architecture Breakdown Cards */}
      <Container id="menu-cluster" className="py-5" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <div className="text-center mb-5">
          <h2 className="fw-bold tracking-tight mb-2" style={{ color: '#1E140F', fontFamily: "'Playfair Display', serif" }}>☕ House Microservices Blend</h2>
          <p className="text-muted fs-5 fw-light mx-auto" style={{ maxWidth: '650px' }}>
            Decoupled service nodes processing items synchronously over unified relational databases.
          </p>
        </div>

        <Row className="g-4">
          <Col lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3 text-start" style={{ borderRadius: '24px', backgroundColor: '#ffffff', border: '1px solid #E6DFD5' }}>
              <Card.Body className="d-flex flex-column align-items-start">
                <div className="p-3 mb-3 rounded-3 fs-3" style={{ backgroundColor: '#F4ECE1', color: '#6F4E37' }}>☕</div>
                <Card.Title className="fw-bold mb-2" style={{ color: '#1E140F' }}>Menu Microservice</Card.Title>
                <Badge style={{ backgroundColor: '#6F4E37' }} className="mb-3 px-2 py-1">Port 8085</Badge>
                <Card.Text className="text-muted small flex-grow-1">
                  Powers data schemas containing espresso item listings, bakery rates, stock allocations, and category routing structures.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3 text-start" style={{ borderRadius: '24px', backgroundColor: '#ffffff', border: '1px solid #E6DFD5' }}>
              <Card.Body className="d-flex flex-column align-items-start">
                <div className="p-3 mb-3 rounded-3 fs-3" style={{ backgroundColor: '#F4ECE1', color: '#6F4E37' }}>🛍️</div>
                <Card.Title className="fw-bold mb-2" style={{ color: '#1E140F' }}>Order Tracking Node</Card.Title>
                <Badge style={{ backgroundColor: '#A07855' }} className="mb-3 px-2 py-1">Port 8086</Badge>
                <Card.Text className="text-muted small flex-grow-1">
                  Processes real-time customer invoice calculations by communicating with Port 8085 via declarative Spring Cloud proxy maps.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3 text-start" style={{ borderRadius: '24px', backgroundColor: '#ffffff', border: '1px solid #E6DFD5' }}>
              <Card.Body className="d-flex flex-column align-items-start">
                <div className="p-3 mb-3 rounded-3 fs-3" style={{ backgroundColor: '#F4ECE1', color: '#6F4E37' }}>💻</div>
                <Card.Title className="fw-bold mb-2" style={{ color: '#1E140F' }}>Barista Core Interface</Card.Title>
                <Badge bg="dark" className="mb-3 px-2 py-1">Port 3000</Badge>
                <Card.Text className="text-muted small flex-grow-1">
                  Translates incoming telemetry states into elegant customer management boards, dynamic modal forms, and metrics trackers.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
