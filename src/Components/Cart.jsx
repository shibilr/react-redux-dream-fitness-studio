import React from 'react'
import { Container, Row, Col, Card, Button, Image, Badge, ListGroup, Form, InputGroup } from 'react-bootstrap'
import { FaTrash, FaShoppingBag, FaLock, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from '../redux/slices/cartSlice'
import Swal from 'sweetalert2';

function Cart() {
  const dispatch = useDispatch();

  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleCheckout = () => {
    Swal.fire({
      title: "Proceed to Checkout?",
      text: "Are you sure you want to continue with your order?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Continue",
      cancelButtonText: "Cancel",
      background: "#171717",
      color: "#ffffff"
    }).then((result) => {

      if (result.isConfirmed) {
        Swal.fire({
          title: "Order Confirmed!",
          text: "Your checkout process has been completed successfully.",
          icon: "success",
          confirmButtonColor: "#dc3545",
          background: "#171717",
          color: "#ffffff"
        });
      }
    });
  };

  return (
    <Container fluid className="bg-black text-white min-vh-100 py-5">
      <Container>
        {/* PAGE HEADING */}
        <Row className="mb-5 align-items-center">
          <Col>
            <h1 className="fw-bold">Shopping <span className="text-danger">Cart</span></h1>
            <p className="text-secondary">Review your selected fitness products.</p>
          </Col>
          <Col xs="auto">
            <Button variant="danger" onClick={() => dispatch(clearCart())} disabled={cartItems.length === 0}> Empty Cart</Button>
          </Col>
          <Col xs="auto">
            <Badge bg="success" className="py-3 fs-6">{totalItems} Items </Badge>
          </Col>
        </Row>

        <Row className="g-4">
          {/* LEFT SIDE - CART PRODUCTS */}
          <Col lg={8}>
            <Card bg="dark" text="white" className="border-secondary">
              <Card.Header className="border-secondary py-3">
                <h5 className="mb-0"><FaShoppingBag className="me-2 text-danger" />Your Cart Items</h5>
              </Card.Header>

              <Card.Body>
                {cartItems.length === 0 ? (
                  <div className="text-center py-5">
                    <FaShoppingBag size={50} className="text-secondary mb-3" />
                    <h4>Your Cart is Empty</h4>
                    <p className="text-secondary">Add some products to your shopping cart.</p>
                    <Link to="/creatine" className="btn btn-danger">Shop Now</Link>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <Row key={item.id} className="align-items-center border-bottom border-secondary py-4 g-3">
                      <Col xs={4} md={3}>
                        <Image src={item.image} fluid rounded />
                      </Col>
                      <Col xs={8} md={5}>
                        <Badge bg="danger" className="mb-2">Fitness Product</Badge>
                        <h5>{item.name}</h5>
                        <p className="text-secondary mb-2">{item.brand} </p>
                        <h5 className="text-success fw-bold">₹{item.price.toLocaleString("en-IN")}</h5>

                        <Button variant="danger" size="sm" onClick={() => dispatch(removeFromCart(item.id))}><FaTrash className="me-2" />Remove </Button>
                      </Col>
                      <Col md={4}>
                        <Form.Label className="text-secondary">
                          Quantity
                        </Form.Label>
                        <InputGroup>
                          <Button variant="outline-light" onClick={() => dispatch(decreaseQuantity(item.id))} disabled={item.quantity === 1}>-</Button>
                          <Form.Control value={item.quantity} readOnly className="bg-dark text-white text-center" />
                          <Button variant="outline-light" onClick={() => dispatch(increaseQuantity(item.id))}> + </Button>
                        </InputGroup>
                      </Col>
                    </Row>
                  ))
                )}
              </Card.Body>
            </Card>

            {/* CONTINUE SHOPPING */}
            <Link to="/creatine" className="btn my-5 rounded p-2 bg-dark text-light"> Continue Shopping <FaArrowRight /> </Link>
          </Col>

          {/* ORDER SUMMARY */}
          <Col lg={4}>
            <Card bg="dark" text="white" className="border-secondary">
              <Card.Header className="border-secondary py-3">
                <h5 className="mb-0"> Order Summary</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  <ListGroup.Item className="bg-dark text-white border-secondary d-flex justify-content-between">
                    Subtotal<span> ₹{subtotal.toLocaleString("en-IN")}</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="bg-dark text-white border-secondary d-flex justify-content-between">
                    Delivery Charges <span className="text-success">Free </span>
                  </ListGroup.Item>
                </ListGroup>

                {/* TOTAL */}
                <div className="border-top border-secondary pt-4">
                  <div className="d-flex justify-content-between mb-3">
                    <h5>Total Amount</h5>
                    <h4 className="text-light fw-bold"> ₹{subtotal.toLocaleString("en-IN")}</h4>
                  </div>
                  <Button variant="danger" className="w-100 py-3 fw-bold" disabled={cartItems.length === 0} onClick={handleCheckout}> Proceed to Checkout</Button>
                  <p className="text-secondary text-center mt-3 mb-0"> <FaLock className="me-2" /> Secure Checkout </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Container>
  )

}

export default Cart
