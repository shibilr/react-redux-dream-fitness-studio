import React from 'react';
import { Navbar, Container, Nav, NavDropdown, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaDumbbell, FaArrowRight } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { logoutUser } from '../redux/slices/authSlice';
import './Header.css';

function Header() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const currentUser = useSelector(
        state => state.auth.currentUser
    );
    const handleLogout = () => {
        dispatch(logoutUser());
        Swal.fire({
            title: "Logged Out!",
            text: "You have successfully logged out.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
            background: "#1c1c1c",
            color: "#ffffff"
        });
        navigate("/");
    };

    return (
        <Navbar expand="lg" className="gym-navbar" sticky="top">
            <Container>
                {/* Logo */}
                <Navbar.Brand as={Link} to="/" className="gym-logo">
                    <FaDumbbell className="logo-icon" />
                    <div className="logo-text">
                        <h3>DREAM</h3><span>FITNESS STUDIO</span>
                    </div>
                </Navbar.Brand>

                {/* Mobile Toggle */}
                <Navbar.Toggle aria-controls="gym-navbar-nav" className="custom-toggler" />
                <Navbar.Collapse id="gym-navbar-nav">

                    {/* Navigation Links */}
                    <Nav className="mx-auto gym-nav-links">
                        <Nav.Link as={Link} to="/"> Home</Nav.Link>
                        <Nav.Link as={Link} to="/fitbrowse"> Fit Browse</Nav.Link>
                        <NavDropdown title="Supplements" id="supplements-dropdown">
                            <NavDropdown.Item as={Link} to="/creatine"> Creatine</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/massgainer"> Mass Gainer</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/omega"> Omega 3</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/preworkout"> Pre Workout</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/proteinpowder"> Protein Powder </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link as={Link} to="/membership">Membership</Nav.Link>
                        <Nav.Link as={Link} to="/cart"> Cart</Nav.Link>
                    </Nav>

                    {/* Authentication Button */}
                    <div className="header-btn">
                        {currentUser ? (
                            <div className="d-flex align-items-center gap-3">
                                <span className="text-light">Welcome, {currentUser.name} </span>
                                <Button variant="danger" onClick={handleLogout}>Logout</Button>
                            </div>
                        ) : (
                            <Button as={Link} to="/signup" className="join-btn"> JOIN NOW<FaArrowRight className="ms-2" /></Button>
                        )}
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;