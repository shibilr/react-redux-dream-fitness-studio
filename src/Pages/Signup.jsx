import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Tab, Nav } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { registerUser, loginUser } from '../redux/slices/authSlice';

function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector(state => state.auth.users);
  const currentUser = useSelector(state => state.auth.currentUser);

  // Registration State
  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);

  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");


  // Registration Function
  const handleRegister = (e) => {

    e.preventDefault();

    if (
      !name.trim() ||
      !registerEmail.trim() ||
      !phone.trim() ||
      !registerPassword ||
      !confirmPassword
    ) {
      Swal.fire("Error", "Please fill all fields!", "error");
      return;
    }

    if (registerPassword.length < 6) {
      Swal.fire(
        "Error",
        "Password must contain at least 6 characters.",
        "error"
      );
      return;
    }

    if (registerPassword !== confirmPassword) {
      Swal.fire(
        "Password Mismatch",
        "Passwords do not match!",
        "error"
      );
      return;
    }

    if (!terms) {
      Swal.fire(
        "Terms Required",
        "Please accept the Terms & Conditions.",
        "warning"
      );
      return;
    }

    const emailExists = users.some(
      user => user.email.toLowerCase() === registerEmail.trim().toLowerCase()
    );

    if (emailExists) {
      Swal.fire(
        "Account Exists",
        "This email is already registered!",
        "warning"
      );
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: registerEmail.trim().toLowerCase(),
      phone,
      password: registerPassword
    };

    dispatch(registerUser(newUser));

    Swal.fire({
      title: "Registration Successful!",
      text: "Your account has been created successfully.",
      icon: "success",
      background: "#1c1c1c",
      color: "#ffffff"
    });

    // Clear registration form
    setName("");
    setRegisterEmail("");
    setPhone("");
    setRegisterPassword("");
    setConfirmPassword("");
    setTerms(false);

  };


  // Login Function
  const handleLogin = (e) => {

    e.preventDefault();

    if (!loginEmail.trim() || !loginPassword) {
      Swal.fire("Error", "Please enter email and password!", "error");
      return;
    }

    const user = users.find(
      item =>
        item.email === loginEmail.trim().toLowerCase() &&
        item.password === loginPassword
    );

    if (!user) {
      Swal.fire(
        "Login Failed",
        "Invalid email or password!",
        "error"
      );
      return;
    }

    dispatch(loginUser({
      email: loginEmail.trim().toLowerCase(),
      password: loginPassword
    }));

    Swal.fire({
      title: "Login Successful!",
      text: `Welcome ${user.name}!`,
      icon: "success",
      timer: 1800,
      showConfirmButton: false,
      background: "#1c1c1c",
      color: "#ffffff"
    }).then(() => {
      navigate("/");
    });

  };


  return (

    <div className="d-flex align-items-center justify-content-center min-vh-100 py-5" style={{ backgroundColor: "#0b0b0b" }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={5} md={7} sm={10}>
            <Card className="text-light border-secondary shadow-lg" style={{ backgroundColor: "#171717" }}>
              <Card.Body className="p-4 p-md-5">
                <h1 className="text-center fw-bold mb-2" style={{ color: "#ff5722" }}>
                  <span className='text-light'>Dream</span> Fitness Studio
                </h1>
                <p className="text-center text-secondary mb-4">
                  Welcome to your fitness journey!
                </p>
                <Tab.Container defaultActiveKey="signup">
                  <Nav variant="pills" className="nav-fill mb-4">
                    <Nav.Item>
                      <Nav.Link eventKey="signup" className="fw-bold">
                        Sign Up
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="login" className="fw-bold">
                        Login
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>

                  <Tab.Content>
                    {/* SIGN UP FORM */}
                    <Tab.Pane eventKey="signup">
                      <h3 className="text-center mb-4">
                        Create Account
                      </h3>
                      <Form onSubmit={handleRegister}>
                        <Form.Group className="mb-3">
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control type="text" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>Email Address</Form.Label>
                          <Form.Control type="email" placeholder="Enter your email" value={registerEmail} onChange={(e) => setRegisterEmail(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control type="tel" placeholder="Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control type="password" placeholder="Create a password" value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>Confirm Password</Form.Label>
                          <Form.Control type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-4">
                          <Form.Check type="checkbox" label="I agree to the Terms & Conditions" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                        </Form.Group>

                        <Button type="submit" className="w-100 py-2 fw-bold border-0" style={{ backgroundColor: "#ff5722" }}> SIGN UP</Button>
                      </Form>
                    </Tab.Pane>

                    {/* LOGIN FORM */}
                    <Tab.Pane eventKey="login">

                      <h3 className="text-center mb-4">
                        Welcome Back!
                      </h3>
                      <Form onSubmit={handleLogin}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email Address</Form.Label>
                          <Form.Control type="email" placeholder="Enter your email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                        </Form.Group>

                        <Form.Group className="mb-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control type="password" placeholder="Enter your password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                        </Form.Group>

                        <Button type="submit" className="w-100 py-2 fw-bold border-0" style={{ backgroundColor: "#ff5722" }}> LOGIN</Button>
                      </Form>
                    </Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SignUp;