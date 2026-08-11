import React, { useState, useEffect } from 'react';
import axiosInstance from 'axios'; 
import { Row, Col, Card } from 'react-bootstrap';

function DashboardMetrics() {
  const [metrics, setMetrics] = useState({ totalOrders: 0, revenue: 0, pendingCount: 0 });
  const ORDER_BASE_URL = 'http://localhost:8086/api/order';

  const fetchLiveTelemetry = () => {
    axiosInstance.get(`${ORDER_BASE_URL}/list`)
      .then(response => {
        const orders = response.data || [];
        const totalOrders = orders.length;
        
        // 💰 REVENUE FIX: Only sum up money from orders that are actually COMPLETED!
        const revenue = orders.reduce((sum, o) => {
          const isCompleted = o.status && o.status.toString().trim().toUpperCase() === 'COMPLETED';
          return isCompleted ? sum + (o.price || 0) : sum;
        }, 0);
        
        // ⏳ PENDING FIX: Count orders that are strictly PENDING
        const pendingCount = orders.filter(o => {
          const statusStr = o.status ? o.status.toString().trim().toUpperCase() : 'PENDING';
          return statusStr === 'PENDING';
        }).length;
        
        setMetrics({ totalOrders, revenue, pendingCount });
      })
      .catch(error => console.error("Order service offline or polling failed:", error));
  };

  useEffect(() => {
    fetchLiveTelemetry(); // Initial page load fetch
    const syncInterval = setInterval(fetchLiveTelemetry, 5000); // 5-second automated background sync
    return () => clearInterval(syncInterval);
  }, []);

  return (
    <Row className="mb-4 g-3">
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-primary text-white text-center py-3">
          <Card.Body>
            <Card.Title className="text-uppercase opacity-75 small fw-bold">📦 Total Orders Placed</Card.Title>
            <h2 className="display-6 fw-bold m-0">{metrics.totalOrders}</h2>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-success text-white text-center py-3">
          <Card.Body>
            <Card.Title className="text-uppercase opacity-75 small fw-bold">💰 Gross Revenue</Card.Title>
            <h2 className="display-6 fw-bold m-0">₹{metrics.revenue.toFixed(2)}</h2>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="shadow-sm border-0 bg-warning text-dark text-center py-3">
          <Card.Body>
            <Card.Title className="text-uppercase opacity-75 small fw-bold">⏳ Active Pending Enquiries</Card.Title>
            <h2 className="display-6 fw-bold m-0">{metrics.pendingCount}</h2>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default DashboardMetrics;
