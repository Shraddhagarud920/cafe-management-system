import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import { Container, Table, Form, Button, Card, Row, Col, Alert, Modal } from 'react-bootstrap';
import DashboardMetrics from '../components/DashboardMetrics'; 

function MenuManagement() {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]); 
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Beverages');
  const [price, setPrice] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [message, setMessage] = useState('');
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [isOrderSubmitting, setIsOrderSubmitting] = useState(false);

  const MENU_BASE_URL = 'http://localhost:8085/api/menu';
  const ORDER_BASE_URL = 'http://localhost:8086/api/order';

  const fetchMenu = () => {
    axios.get(`${MENU_BASE_URL}/items`)
      .then(response => setItems(response.data))
      .catch(error => console.error("Error retrieving menu rows:", error));
  };

  const fetchOrdersQueue = () => {
    axios.get(`${ORDER_BASE_URL}/list`)
      .then(response => setOrders(response.data || []))
      .catch(error => console.error("Error retrieving order queue:", error));
  };

  useEffect(() => {
    fetchMenu();
    fetchOrdersQueue();
    const interval = setInterval(fetchOrdersQueue, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!name || name.trim() === '' || !price || parseFloat(price) <= 0) {
      setMessage("Please enter a valid item name and price.");
      return;
    }

    const productPayload = { name: name.trim(), category, price: parseFloat(price), isAvailable };

    if (isEditing) {
      axios.put(`${MENU_BASE_URL}/update/${currentEditId}`, productPayload)
        .then(() => {
          setMessage("Product updated successfully!");
          resetForm();
          fetchMenu();
        })
        .catch(() => setMessage("Failed to update product."));
    } else {
      axios.post(`${MENU_BASE_URL}/add`, productPayload)
        .then(response => {
          setMessage(response.data || "Product added successfully!");
          resetForm();
          fetchMenu(); 
        })
        .catch(() => setMessage("Failed to add product."));
    }
  };

  const handleEditClick = (item) => {
    setIsEditing(true);
    setCurrentEditId(item.id);
    setName(item.name);
    setCategory(item.category);
    setPrice(item.price);
    setIsAvailable(item.isAvailable !== undefined ? item.isAvailable : item.available);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      axios.delete(`${MENU_BASE_URL}/delete/${id}`)
        .then(response => {
          setMessage(response.data || "Product deleted successfully!");
          fetchMenu();
          if (isEditing && currentEditId === id) resetForm();
        })
        .catch(() => setMessage("Failed to delete product."));
    }
  };

  const handleOrderClick = (item) => {
    setSelectedItem(item);
    setOrderQuantity(1);
    setShowOrderModal(true);
  };

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    if (!selectedItem || orderQuantity < 1) return;

    setIsOrderSubmitting(true);
    
    // ✅ FIXED HERE: Passed exact key name "productId" to align perfectly with your Java Entity variables!
    const orderPayload = { 
      productId: selectedItem.id, 
      quantity: parseInt(orderQuantity, 10) 
    };

    axios.post(`${ORDER_BASE_URL}/add`, orderPayload)
      .then(() => {
        setMessage(`Success! Order created in database status queue.`);
        setShowOrderModal(false);
        fetchOrdersQueue();
      })
      .catch(() => setMessage("Order rejected. Check Order Service connection!"))
      .finally(() => setIsOrderSubmitting(false));
  };

  const handleCompleteOrder = (order) => {
    const updatedOrder = { ...order, status: 'COMPLETED' };
    axios.put(`${ORDER_BASE_URL}/update/${order.id}`, updatedOrder)
      .then(() => {
        setMessage(`Order #${order.id} marked as COMPLETED successfully!`);
        fetchOrdersQueue();
      })
      .catch(error => {
        console.error("Status update execution failed:", error);
        setMessage("Failed to update order status.");
      });
  };

  const resetForm = () => {
    setName(''); setCategory('Beverages'); setPrice(''); setIsAvailable(true);
    setIsEditing(false); setCurrentEditId(null);
  };
  return (
    <Container className="py-2">
      <DashboardMetrics />

      {message && <Alert variant="info" onClose={() => setMessage('')} dismissible className="shadow-sm">{message}</Alert>}
      
      <Row className="g-4 mb-4">
        <Col lg={4}>
          <Card className="shadow-sm border-0 bg-light p-3">
            <Card.Body>
              <h4 className="mb-3 text-dark fw-bold">{isEditing ? "✏️ Edit Menu Item" : "➕ Add New Menu Item"}</h4>
              <Form onSubmit={handleSaveProduct}>
                <Form.Group className="mb-3">
                  <Form.Label>Item Name</Form.Label>
                  <Form.Control type="text" placeholder="e.g., Iced Latte" value={name} onChange={(e) => setName(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Category Group</Form.Label>
                  <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="Beverages">Beverages 🥤</option>
                    <option value="Bakery">Bakery 🥐</option>
                    <option value="Desserts">Desserts 🍰</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Price (INR)</Form.Label>
                  <Form.Control type="number" placeholder="e.g., 180" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Check type="checkbox" label="In Stock & Available" checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)} />
                </Form.Group>
                <Button variant={isEditing ? "primary" : "success"} type="submit" className="w-100 py-2 fw-bold mb-2">
                  {isEditing ? "Update Item Entry" : "Save Item Entry"}
                </Button>
                {isEditing && <Button variant="secondary" className="w-100 py-2 fw-bold" onClick={resetForm}>Cancel Edit</Button>}
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Card className="shadow-sm border-0 p-3">
            <Card.Body>
              <h4 className="mb-3 text-dark fw-bold">Current Active Menu</h4>
              <Table striped bordered hover responsive className="align-middle text-center m-0">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.length === 0 ? (
                    <tr><td colSpan="6" className="text-muted py-3">No menu items found.</td></tr>
                  ) : (
                    items.map(item => {
                      const itemAvailable = item.isAvailable || item.available || item.isAvailable === undefined;
                      return (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          <td className="fw-bold text-start">{item.name || "Blank Name"}</td>
                          <td><span className="badge bg-secondary">{item.category}</span></td>
                          <td className="text-success fw-bold">₹{item.price ? Number(item.price).toFixed(2) : "0.00"}</td>
                          <td>
                            <span className={`badge ${itemAvailable ? 'bg-success' : 'bg-danger'}`}>
                              {itemAvailable ? 'Available' : 'Out of Stock'}
                            </span>
                          </td>
                          <td>
                            <Button variant="warning" size="sm" className="me-2 fw-bold text-dark" onClick={() => handleOrderClick(item)} disabled={!itemAvailable}>
                              Order 🛍️
                            </Button>
                            <Button variant="outline-primary" size="sm" className="me-2 fw-bold" onClick={() => handleEditClick(item)}>Edit</Button>
                            <Button variant="outline-danger" size="sm" className="fw-bold" onClick={() => handleDeleteClick(item.id)}>Delete</Button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={12}>
          <Card className="shadow-sm border-0 p-3 border-top border-warning border-3">
            <Card.Body>
              <h4 className="mb-3 text-dark fw-bold">📋 Live Customer Order Processing Queue</h4>
              <Table striped bordered hover responsive className="align-middle text-center m-0">
                <thead className="table-warning text-dark">
                  <tr>
                    <th>Order ID</th>
                    <th>Product ID Reference</th>
                    <th>Quantity</th>
                    <th>Calculated Amount</th>
                    <th>Live Processing Status</th>
                    <th>Queue Controller Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 ? (
                    <tr><td colSpan="6" className="text-muted py-3">No orders placed in queue database yet.</td></tr>
                  ) : (
                    orders.map(order => {
                      const rawStatus = order.status ? order.status.toString().trim().toUpperCase() : "";
                      const displayStatus = rawStatus || "PENDING";
                      const isCompleted = rawStatus === "COMPLETED";

                      return (
                        <tr key={order.id}>
                          <td><strong>#{order.id}</strong></td>
                          <td>Code Line lookup ID: {order.productId}</td>
                          <td>{order.quantity} units</td>
                          <td className="text-success fw-bold">₹{Number(order.price).toFixed(2)}</td>
                          <td>
                            <span className={`badge px-3 py-2 ${isCompleted ? 'bg-success' : 'bg-danger'}`}>
                              {displayStatus}
                            </span>
                          </td>
                          <td>
                            {!isCompleted ? (
                              <Button variant="success" size="sm" className="fw-bold" onClick={() => handleCompleteOrder(order)}>
                                ✓ Complete Order
                              </Button>
                            ) : (
                              <span className="text-muted small">Processed Done</span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {selectedItem && (
        <Modal show={showOrderModal} onHide={() => setShowOrderModal(false)} centered>
          <Modal.Header closeButton className="bg-dark text-white">
            <Modal.Title>🛒 New Order Request</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handlePlaceOrderSubmit}>
            <Modal.Body>
              <div className="mb-3">
                <h2>{selectedItem.name}</h2>
                <p>Price: ₹{selectedItem.price}</p>
              </div>
              <Form.Group className="mb-3">
                <Form.Label>Quantity</Form.Label>
                <Form.Control type="number" min="1" max="50" value={orderQuantity} onChange={(e) => setOrderQuantity(Math.max(1, parseInt(e.target.value) || 1))} required />
              </Form.Group>
              <hr />
              <div className="d-flex justify-content-between align-items-center">
                <span>Total:</span>
                <span className="text-success fw-bold">₹{(selectedItem.price * orderQuantity).toFixed(2)}</span>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowOrderModal(false)}>Close</Button>
              <Button variant="success" type="submit" disabled={isOrderSubmitting}>
                {isOrderSubmitting ? "Processing..." : "Confirm & Send Order"}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      )}
    </Container>
  );
}

export default MenuManagement;
