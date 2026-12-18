import React, { useRef, useState } from 'react'
import { faMagnifyingGlass, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { InputGroup, Form } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import './Home.css';


function Fitbrowse() {
  const carouselRef = useRef(null);
  const [searchText, setSearchText] = useState("");

  const gyms = [
    {
      id: 1,
      name: "Fitness World Gym",
      location: "Changanassery, Kottayam",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1756301019-b97xpeyxd3qq2hrh8sps.png&w=640&q=60"
    },
    {
      id: 2,
      name: "Unique Fitness Center",
      location: "Kakkanad, Kochi",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1779796567-dnhb7jtfthc2xftjydjv.jpg&w=640&q=60"
    },
    {
      id: 3,
      name: "Dream Gym",
      location: "Kaloor, Kochi",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1776294599-fz6ygcnymxoncujcsnc6.jpg&w=640&q=60"
    },
    {
      id: 4,
      name: "Oxford Gym",
      location: "Ernakulam, Kochi",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1775807991-ycskkkiyavtwl9mih633.jpg&w=640&q=60"
    },
    {
      id: 5,
      name: "Fit Pro Center",
      location: "Kanjikkod, Palakkad",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudio_profile_4379E1DE3BC00C.png&w=640&q=60"
    },
    {
      id: 6,
      name: "DreamFitness Studio",
      location: "Velanthavalam, Palakkad",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1784727691-muwhzyftx8ol8kkukzrq.jpg&w=640&q=60"
    },
    {
      id: 7,
      name: "The Body Planet Gym",
      location: "Palakkad",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1783514871-kfuwzmfzohkk3t1smjvw.JPG&w=640&q=60"
    },
    {
      id: 8,
      name: "T21 Gym",
      location: "Kottayam",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudio_profile_E574FBCFB4EF60.png&w=640&q=60"
    },
    {
      id: 9,
      name: "Dream Gym",
      location: "Idukki",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1768659409-t7p7eiszdyzozipmvw80.jpg&w=640&q=60"
    },
    {
      id: 10,
      name: "Combat Fitness Cut",
      location: "Changanassery, Kottayam",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudio_profile_BB2DA7345BCFBD.png&w=640&q=60"
    },
    {
      id: 11,
      name: "Fitness In",
      location: "Kakkanad, Kochi",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1777460866-nluvoqrxnbabibctgqfp.jpg&w=640&q=60"
    },
    {
      id: 12,
      name: "Octane Fitness",
      location: "Wayanad",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudio_profile_49FA0783BE33DA.png&w=640&q=60"
    },
    {
      id: 13,
      name: "Fitness World Gym",
      location: "Changanassery, Kottayam",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1760672487-eit295guqv0gsamc5nkn.jpeg&w=640&q=60"
    },
    {
      id: 14,
      name: "Unique Fitness Center",
      location: "Kakkanad, Kochi",
      image: "https://fitpass.co.in/_next/image?url=https%3A%2F%2Fcdn.fitimg.in%2Fstudios%2Fstudio1760097032-1fvnbke0fjew3i0axdsd.jpg&w=640&q=60"
    },
    {
      id: 15,
      name: "Dream Gym",
      location: "Kaloor, Kochi",
      image: "https://mumbai.mallsmarket.com/sites/default/files/photos/news/ultimate-performance-first-flagship-gym-in-india-nov2019-3.jpg"
    }
  ]

  const filteredGyms = gyms.filter((gym) =>
    gym.name.toLowerCase().includes(searchText.toLowerCase()) ||
    gym.location.toLowerCase().includes(searchText.toLowerCase())
  );

  const activities = [
    {
      id: 1,
      title: "Cardio",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
    },
    {
      id: 2,
      title: "Yoga",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"
    },
    {
      id: 3,
      title: "Gym Workout",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61"
    },
    {
      id: 4,
      title: "Zumba",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a"
    },
    {
      id: 5,
      title: "Cycling",
      image: "https://images.unsplash.com/photo-1534787238916-9ba6764efd4f"
    }
  ];

  const scrollCarousel = (direction) => {
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -400 : 400,
      behavior: 'smooth'
    });
  };
  return (
    <div className='d-flex flex-column min-vh-100'>
      <div className='flex-grow-1 text-light' style={{ backgroundColor: "#0b0b0b" }}>
        <div className='container'>
          {/* About */}
          <div className='container-row d-flex'>
            <div className='col-lg-10 mt-5'>
              <h1>Explore 500+ Fitness Studio Across 50+ Locations in Kerala.</h1>
              <p>Aim to achieve fitness like your way.Join the best fitness studio that will push you to reach your limits.Hit your goals in these best gyms near you where you where you can achieve your fitness goals like weight loss,weight gain,bulk-up,muscle toning,body toning and a lot more.These best fitness studios can offer you the best workouts nearby that will amplify your performance,pushing you towards wellness and healthy life.Join your favourite today.</p>
            </div>
            <div className='col-lg-2'>
              <img src="https://cdn.fitimg.in/fitshop/activity_1741776024-31wuzsrvlribk0puvrwt.png" alt="no image" />
            </div>
          </div>
          {/* Search area */}
          <div className='container-row'>
            <div className='col-lg-4'>

              <InputGroup>
                <InputGroup.Text> <FontAwesomeIcon icon={faMagnifyingGlass} /></InputGroup.Text>
                <Form.Control type="text" placeholder="Search gym name or location..." value={searchText} onChange={(e) => setSearchText(e.target.value)} />
              </InputGroup>
            </div>
          </div>

          {/* Gym Cards */}
          <div className='row mt-5 g-4'>
            {filteredGyms.length > 0 ? (
              filteredGyms.map((gym) => (
                <div className='col-lg-4 col-md-6 col-sm-12' key={gym.id}>
                  <Card className='program-card h-100'>
                    <Card.Img variant="top" src={gym.image} alt={gym.name} />
                    <Card.Body className='text-center'>
                      <Card.Title> {gym.name} </Card.Title>
                      <Card.Text> {gym.location} </Card.Text>
                      <div className='text-light d-flex justify-content-center gap-1'>
                        <FontAwesomeIcon icon={faStar} className='mt-1' />
                        <p>5</p>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))
            ) : (
              <div className='text-center text-light mt-5'>
                <h3>No Gyms Found!</h3>
                <p>Try searching with another gym name or location.</p>
              </div>
            )}
          </div>

          {/* Fitness Activities */}
          <h1 className='text-center mt-5'>Access Fitness Activities</h1>
          {/* Fitness Activities Carousel */}
          <div className="fitness-carousel-section">
            <button className="fitness-arrow left" onClick={() => scrollCarousel('left')}> &#10094;</button>
            <div className="fitness-carousel" ref={carouselRef}>
              {activities.map((activity) => (
                <div className="fitness-card" key={activity.id}>
                  <img src={activity.image} alt={activity.title} />
                  <div className="fitness-card-overlay">
                    <h4>{activity.title}</h4>
                  </div>
                </div>
              ))}
            </div>
            <button className="fitness-arrow right" onClick={() => scrollCarousel('right')}>&#10095;</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fitbrowse
