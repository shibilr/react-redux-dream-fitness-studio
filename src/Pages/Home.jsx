import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaDumbbell, FaHeartbeat, FaUsers, FaRunning, FaArrowRight, FaCheckCircle, FaClock, FaAward } from 'react-icons/fa';
import './Home.css';

function Home() {

    return (
        <div className="home-page">
            {/* Hero section */}
            <section className="hero-section">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={8} md={10}>
                            <div className="hero-content">
                                <p className="hero-subtitle">WELCOME TO DREAM FITNESS STUDIO</p>
                                <h1>BUILD YOUR BODY.<br /><span>BUILD YOUR CONFIDENCE.</span></h1>
                                <p className="hero-description">
                                    Transform your body, strengthen your mind
                                    and achieve your fitness goals with our
                                    professional trainers and world-class
                                    facilities.
                                </p>
                                <div className="hero-buttons">
                                    <Button as={Link} to="/signup" className="hero-btn"> JOIN US NOW<FaArrowRight className="ms-2" /> </Button>
                                    <Button href="#programs" className="hero-outline-btn"> EXPLORE PROGRAMS</Button>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <div className="hero-bottom-text">
                    NO PAIN NO GAIN
                </div>
            </section>


            {/* GYM DETAILs */}
            <section className="stats-section">
                <Container>
                    <Row className="text-center">
                        <Col md={3} xs={6} className="stat-item">
                            <FaUsers />
                            <h2>500+</h2>
                            <p>HAPPY MEMBERS</p>
                        </Col>

                        <Col md={3} xs={6} className="stat-item">
                            <FaDumbbell />
                            <h2>20+</h2>
                            <p>GYM EQUIPMENTS</p>
                        </Col>


                        <Col md={3} xs={6} className="stat-item">
                            <FaAward />
                            <h2>10+</h2>
                            <p>EXPERIENCE</p>
                        </Col>

                        <Col md={3} xs={6} className="stat-item">
                            <FaHeartbeat />
                            <h2>10+</h2>
                            <p>PROFESSIONAL TRAINERS</p>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* ABOUT */}
            <section className="about-section" id="about">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6}>
                            <div className="about-image">
                                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900" alt="Modern gym interior" />
                                <div className="experience-box">
                                    <h2>10+</h2>
                                    <p>YEARS OF EXPERIENCE</p>
                                </div>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="about-content">
                                <p className="section-subtitle">
                                    ABOUT OUR GYM
                                </p>
                                <h2 className="section-heading">
                                    WE HELP YOU BUILD
                                    <span> YOUR BEST SELF</span>
                                </h2>
                                <p className="about-description">
                                    Dream Fitness Studio is a place where
                                    fitness meets determination. We provide
                                    a motivating environment, modern
                                    equipment and professional guidance
                                    to help you achieve your fitness goals.
                                </p>
                                <div className="about-features">
                                    <p> <FaCheckCircle /> Modern Gym Equipment</p>
                                    <p> <FaCheckCircle /> Experienced Fitness Trainers </p>
                                    <p> <FaCheckCircle /> Personal Training Programs</p>
                                    <p> <FaCheckCircle /> Friendly Fitness Environment</p>
                                </div>
                                <Button as={Link} to="/membership" className="about-btn"> EXPLORE MEMBERSHIP<FaArrowRight className="ms-2" /></Button>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


            {/* ================= PROGRAMS SECTION ================= */}
            <section className="programs-section" id="programs">
                <Container>
                    <div className="section-header text-center">
                        <p className="section-subtitle"> WHAT WE OFFER</p>
                        <h2 className="section-heading"> OUR FITNESS <span>PROGRAMS</span></h2>
                        <p> Choose your fitness journey and start transforming yourself today.</p>
                    </div>

                    <Row className="g-4 mt-4">
                        {/* Strength Training */}
                        <Col lg={3} md={6}>
                            <Card className="program-card">
                                <Card.Img variant="top" src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600" />
                                <Card.Body>
                                    <FaDumbbell className="program-icon" />
                                    <Card.Title> STRENGTH TRAINING</Card.Title>
                                    <Card.Text> Build strength and improve your overall fitness with structured training. </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Cardio */}
                        <Col lg={3} md={6}>
                            <Card className="program-card">
                                <Card.Img
                                    variant="top"
                                    src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600" />
                                <Card.Body>
                                    <FaRunning className="program-icon" />
                                    <Card.Title>
                                        CARDIO TRAINING
                                    </Card.Title>
                                    <Card.Text>
                                        Improve cardiovascular fitness
                                        with energetic cardio
                                        workouts.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Personal Training */}
                        <Col lg={3} md={6}>
                            <Card className="program-card">
                                <Card.Img
                                    variant="top"
                                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600" />
                                <Card.Body>
                                    <FaUsers className="program-icon" />
                                    <Card.Title>
                                        PERSONAL TRAINING
                                    </Card.Title>
                                    <Card.Text>
                                        Get professional guidance
                                        and personalized workout
                                        programs.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Fitness */}
                        <Col lg={3} md={6}>
                            <Card className="program-card">
                                <Card.Img
                                    variant="top"
                                    src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600" />
                                <Card.Body>
                                    <FaHeartbeat className="program-icon" />
                                    <Card.Title>
                                        FITNESS & WELLNESS
                                    </Card.Title>
                                    <Card.Text>
                                        Focus on flexibility,
                                        mobility and overall
                                        physical wellness.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>


            {/* ================= WHY CHOOSE US ================= */}

            <section className="choose-section">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6}>
                            <p className="section-subtitle">
                                WHY CHOOSE US
                            </p>
                            <h2 className="section-heading">
                                YOUR FITNESS.
                                <br />
                                <span>OUR PASSION.</span>
                            </h2>
                            <p className="choose-description">
                                We believe fitness is not just about
                                lifting weights. It is about building
                                discipline, confidence and a healthy
                                lifestyle.
                            </p>
                            <div className="choose-feature">
                                <FaClock />
                                <div>
                                    <h5>Flexible Workout Hours</h5>
                                    <p>
                                        Convenient workout schedules
                                        to suit your daily routine.
                                    </p>
                                </div>
                            </div>

                            <div className="choose-feature">
                                <FaUsers />
                                <div>
                                    <h5>Expert Fitness Trainers</h5>
                                    <p>
                                        Professional guidance to help
                                        you train safely.
                                    </p>
                                </div>
                            </div>

                            <div className="choose-feature">
                                <FaDumbbell />
                                <div>
                                    <h5>Modern Equipment</h5>
                                    <p>
                                        Quality equipment for different
                                        fitness activities.
                                    </p>
                                </div>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="choose-image">
                                <img
                                    src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=900"
                                    alt="Fitness training" />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="cta-section">
                <Container className="text-center">
                    <p className="section-subtitle">
                        YOUR JOURNEY STARTS HERE
                    </p>
                    <h2>
                        READY TO <span>TRANSFORM</span>
                        <br />
                        YOURSELF?
                    </h2>
                    <p>
                        Take the first step towards a stronger
                        and healthier lifestyle.
                    </p>
                    <Button as={Link} to="/signup" className="hero-btn"> BECOME A MEMBER <FaArrowRight className="ms-2" /></Button>
                </Container>
            </section>
        </div>
    );
}

export default Home;
