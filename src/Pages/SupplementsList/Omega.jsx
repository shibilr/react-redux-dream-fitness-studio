import React, { useState } from 'react';
import "./Card.css";
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card, Form, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import Swal from 'sweetalert2';

function Omega() {
  const dispatch = useDispatch();

  // Search and filter states
  const [searchText, setSearchText] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const activities = [
    {
      id: 1,
      amount: 1450,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2018/06/NB-MBZ-1010-03-01.jpg",
      title: "Fish Oil(1000mg)",
      by: "MuscleBlaze",
      button: "Add to cart",
      star: 5
    },
    {
      id: 2,
      amount: 1350,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-DRP-1002-01-1762160006.jpg",
      title: "Fish Oil(1000mg)",
      by: "Dr.Morepen",
      button: "Add to cart",
      star: 4
    },
    {
      id: 3,
      amount: 1290,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2018/03/NB-NOW-1002-01-01.jpg",
      title: "Fish Oil(1000mg)",
      by: "Now Foods",
      button: "Add to cart",
      star: 5
    },
    {
      id: 4,
      amount: 1300,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NUT-1031-01.png",
      title: "Fish Oil(1000mg)",
      by: "NutraBay",
      button: "Add to cart",
      star: 4
    },
    {
      id: 5,
      amount: 1500,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-4329-featured_image-MuscleBlaze_Omega_3_Fish_Oil_Gold_1250mg__Triple_Strength_Formula_560mg_EPA__400mg_DHA__60_Caps.jpg",
      title: "Fish Oil(1000mg)",
      by: "MuscleBlaze",
      button: "Add to cart",
      star: 5
    },
    {
      id: 6,
      amount: 1290,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2021/04/NB-GNC-1061-03-01.jpg",
      title: "Fish Oil(1000mg)",
      by: "GNC",
      button: "Add to cart",
      star: 4
    },
    {
      id: 7,
      amount: 1399,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-MUT-1021-PA-1785406591.png",
      title: "Fish Oil(1000mg)",
      by: "MuscleTech",
      button: "Add to cart",
      star: 5
    },
    {
      id: 8,
      amount: 1499,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2021/04/NB-SWI-1011-04-01.jpg",
      title: "Fish Oil(1000mg)",
      by: "Swisse",
      button: "Add to cart",
      star: 3
    },
    {
      id: 9,
      amount: 1299,
      img: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/9356280a.webp",
      title: "Fish Oil(1000mg)",
      by: "INLIFE",
      button: "Add to cart",
      star: 4
    },
    {
      id: 10,
      amount: 1169,
      img: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/21854190a.webp",
      title: "Fish Oil(1000mg)",
      by: "Revital",
      button: "Add to cart",
      star: 5
    },
    {
      id: 11,
      amount: 1200,
      img: "https://th.bing.com/th?id=OPAC.RoapXMcm7S7%2bGg474C474&w=474&h=474&qlt=100&o=5&dpr=1.3&pid=21.1",
      title: "Fish Oil(1000mg)",
      by: "GoodLife",
      button: "Add to cart",
      star: 4
    }
  ];

  // Get unique brands
  const brands = [
    ...new Set(activities.map((activity) => activity.by))
  ];

  // Search and filter products
  const filteredActivities = activities.filter((activity) => {

    const matchesSearch =
      activity.title.toLowerCase().includes(searchText.toLowerCase()) ||
      activity.by.toLowerCase().includes(searchText.toLowerCase());

    const matchesBrand =
      selectedBrand === "All" || activity.by === selectedBrand;

    let matchesPrice = true;

    if (priceRange === "below1000") {
      matchesPrice = activity.amount < 1000;
    }
    else if (priceRange === "1000-1300") {
      matchesPrice = activity.amount >= 1000 && activity.amount <= 1300;
    }
    else if (priceRange === "1301-1500") {
      matchesPrice = activity.amount >= 1301 && activity.amount <= 1500;
    }
    else if (priceRange === "above1500") {
      matchesPrice = activity.amount > 1500;
    }

    return matchesSearch && matchesBrand && matchesPrice;
  });

  // Add product to cart
  const handleAddToCart = (activity) => {

    dispatch(addToCart({
      id: `omega-${activity.id}`,
      name: activity.title,
      brand: activity.by,
      price: activity.amount,
      image: activity.img
    }));

    Swal.fire({
      title: "Added to Cart!",
      text: `${activity.by} ${activity.title} added successfully.`,
      icon: "success",
      showConfirmButton: false,
      timer: 1800,
      background: "#1c1c1c",
      color: "#ffffff"
    });
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchText("");
    setSelectedBrand("All");
    setPriceRange("All");
  };

  return (

    <div className='d-flex flex-column min-vh-100'>
      <div style={{ backgroundColor: "#0b0b0b" }} className='flex-grow-1 text-light'>
        <h1 className='text-center pt-5'> Omega-3 Fish Oil</h1>
        <div className='container'>

          {/* Search and Filter Section */}
          <div className="row my-5 g-3">
            {/* Search */}
            <div className="col-lg-4">
              <Form.Control type="text" placeholder="Search product or brand..." value={searchText} onChange={(e) => setSearchText(e.target.value)} />
            </div>

            {/* Brand Filter */}
            <div className="col-lg-3">
              <Form.Select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                <option value="All">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </Form.Select>
            </div>

            {/* Price Filter */}
            <div className="col-lg-3">
              <Form.Select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                <option value="All">All Prices</option>
                <option value="below1000">Below ₹1000</option>
                <option value="1000-1300">₹1000 - ₹1300</option>
                <option value="1301-1500">₹1301 - ₹1500</option>
                <option value="above1500">Above ₹1500</option>
              </Form.Select>
            </div>

            {/* Clear Button */}
            <div className="col-lg-2">
              <Button variant="danger" className="w-100" onClick={handleClearFilters}> Clear </Button>
            </div>
          </div>

          {/* Product Cards */}
          <div className="row g-4">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity) => (
                <div className='col-lg-3 col-md-6' key={activity.id}>
                  <Card style={{ width: '18rem' }} className='program-card'>
                    <Card.Img variant="top" src={activity.img} />
                    <Card.Body className='text-center'>
                      <Card.Title> Product: {activity.title}</Card.Title>
                      <Card.Text className='fs-5'> By: {activity.by}</Card.Text>
                      <div className='text-light d-flex align-items-center justify-content-center gap-1'>
                        <p><FontAwesomeIcon icon={faStar} className='mt-1' />{activity.star}</p>
                      </div>
                      <h4 className='text-light'> <span className='text-success'> &#8377; </span> {" "}{activity.amount}</h4>
                      <button className="join-btn" onClick={() => handleAddToCart(activity)}> {activity.button} </button>
                    </Card.Body>
                  </Card>
                </div>
              ))
            ) : (
              <h3 className="text-center text-warning my-5"> No Products Found!</h3>
            )}
          </div>

          {/* About Omega-3 Section */}
          <h1 style={{ color: "#ff5722" }} className="text-center mt-5"> About Omega-3 Fish Oil</h1>
          <p className="fs-5">
            Omega-3 fatty acids are essential polyunsaturated fats.
            ALA, EPA, and DHA are the three main types. They are
            found in foods such as fatty fish, flaxseed, and walnuts.
          </p>
          <p className='fs-5'>
            The three main types of Omega-3 fatty acids are:
          </p>
          <ul className='fs-5'>
            <li>ALA – Plant sources such as flaxseed, chia, and walnuts.</li>
            <li>EPA – Marine sources such as fatty fish.</li>
            <li>DHA – Found in fish and algae.</li>
          </ul>

          <h3 style={{ color: "#ff5722" }} className="mt-5"> Health Information</h3>
          <ul className="fs-5">
            <li> Omega-3 fatty acids are involved in normal body functions.</li>
            <li> They can be obtained from a balanced diet that includes suitable food sources. </li>
            <li>
              Supplement suitability varies by individual. Ask a
              qualified healthcare professional before considering
              supplements.
            </li>
          </ul>

        </div>

      </div>

    </div>

  );
}

export default Omega;