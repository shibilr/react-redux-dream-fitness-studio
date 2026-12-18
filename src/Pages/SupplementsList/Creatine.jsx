import "./Card.css";
import { useState } from "react";
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card, Form, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import Swal from 'sweetalert2';

function Creatine() {

  const dispatch = useDispatch();

  // Search and Filter States
  const [searchText, setSearchText] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  // Product Details
  const activities = [
    {
      id: 1,
      amount: 1290,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-170-featured_image-Wellcore_Wellversed__Micronised_Creatine_Monohydrate__100_gm_022_Lb_Unflavored.jpg",
      title: "Creatine Monohydrate",
      by: "Wellcore",
      button: "Add to cart",
      star: 5
    },
    {
      id: 2,
      amount: 1200,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NUT-1009-03-1785326905.png",
      title: "Creatine Monohydrate",
      by: "NutraBay",
      button: "Add to cart",
      star: 4
    },
    {
      id: 3,
      amount: 1500,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-OPT-1012-04-1772083982.jpg",
      title: "Creatine Monohydrate",
      by: "Optimum Nutrition",
      button: "Add to cart",
      star: 5
    },
    {
      id: 4,
      amount: 1300,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-5001-featured_image-GNC_Pro_Performance_Creatine_Monohydrate__100_gm_022_Lb_Unflavoured.png",
      title: "Creatine Monohydrate",
      by: "GNC",
      button: "Add to cart",
      star: 4
    },
    {
      id: 5,
      amount: 1499,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2023/10/NB-NAK-1021-02-01.jpg",
      title: "Creatine Monohydrate",
      by: "Nakpro",
      button: "Add to cart",
      star: 5
    },
    {
      id: 6,
      amount: 1300,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-850-featured_image-BPI_Micronized_Creatine___250g_Unflavoured.jpg",
      title: "Creatine Monohydrate",
      by: "BPI",
      button: "Add to cart",
      star: 4
    },
    {
      id: 7,
      amount: 1550,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-OSC-1007-01-1772096323.jpg",
      title: "Creatine Monohydrate",
      by: "One Science",
      button: "Add to cart",
      star: 5
    },
    {
      id: 8,
      amount: 1400,
      img: "https://tse2.mm.bing.net/th/id/OIP.4aEaS0VsHr7sQvjn2sczhgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Creatine Monohydrate",
      by: "NutraBio",
      button: "Add to cart",
      star: 3
    },
    {
      id: 9,
      amount: 1390,
      img: "https://m.media-amazon.com/images/I/61-DwDZHAfL._SL1500_.jpg",
      title: "Creatine Monohydrate",
      by: "Wellcore(Tropical tango)",
      button: "Add to cart",
      star: 4
    },
    {
      id: 10,
      amount: 1100,
      img: "https://nutritioncy.com/wp-content/uploads/2024/07/on-creatine-capsules.png",
      title: "Creatine Monohydrate",
      by: "Optimum Nutrition Capsule",
      button: "Add to cart",
      star: 5
    },
    {
      id: 11,
      amount: 690,
      img: "https://nutristat.com/cdn/shop/products/Creatine300g.jpg?v=1666895703",
      title: "Creatine Monohydrate",
      by: "Nutristat",
      button: "Add to cart",
      star: 4
    }
  ];

  // Get Unique Brands
  const brands = [
    ...new Set(activities.map((activity) => activity.by))
  ];

  // Search and Filter Logic
  const filteredActivities = activities.filter((activity) => {

    // Search by product name or brand
    const matchesSearch =
      activity.title.toLowerCase().includes(searchText.toLowerCase()) ||
      activity.by.toLowerCase().includes(searchText.toLowerCase());

    // Brand Filter
    const matchesBrand =
      selectedBrand === "All" || activity.by === selectedBrand;

    // Price Filter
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

  // Add Product to Cart
  const handleAddToCart = (activity) => {

    dispatch(addToCart({
      id: `creatine-${activity.id}`,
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

  return (

    <div className="d-flex flex-column min-vh-100">
      <div style={{ backgroundColor: "#0b0b0b" }} className="text-light flex-grow-1">
        <h1 className="text-center pt-5">Creatine</h1>
        <div className="container">
          {/* Search and Filter Section */}
          <div className="row my-4">
            {/* Search Input */}
            <div className="col-md-4 mb-3">
              <Form.Control type="text" placeholder="Search products or brands..." value={searchText} onChange={(e) => setSearchText(e.target.value)} />
            </div>
            {/* Brand Filter */}
            <div className="col-md-3 mb-3">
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
            <div className="col-md-3 mb-3">
              <Form.Select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                <option value="All">All Prices</option>
                <option value="below1000">Below ₹1000</option>
                <option value="1000-1300">₹1000 - ₹1300</option>
                <option value="1301-1500">₹1301 - ₹1500</option>
                <option value="above1500">Above ₹1500</option>
              </Form.Select>
            </div>

            {/* Clear Filter Button */}
            <div className="col-md-2 mb-3">
              <Button variant="danger" className="w-100" onClick={() => {
                setSearchText("");
                setSelectedBrand("All");
                setPriceRange("All");
              }}>Clear </Button>
            </div>
          </div>

          {/* Product Cards */}
          <div className="row">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity) => (
                <div className="col-lg-3 mb-4" key={activity.id}>
                  <Card style={{ width: '18rem' }} className="program-card">
                    <Card.Img variant="top" src={activity.img} />
                    <Card.Body className="text-center">
                      <Card.Title> Product: {activity.title}</Card.Title>
                      <Card.Text className="fs-5"> By: {activity.by}</Card.Text>

                      {/* Star Rating */}
                      <div className="text-light d-flex align-items-center justify-content-center gap-1">
                        <p><FontAwesomeIcon icon={faStar} className="mt-1" /> {activity.star}</p>
                      </div>

                      {/* Product Price */}
                      <h4 className="text-light"><span className="text-success">&#8377; </span> {activity.amount} </h4>

                      {/* Add to Cart Button */}
                      <button className="join-btn" onClick={() => handleAddToCart(activity)}> {activity.button} </button>
                    </Card.Body>
                  </Card>
                </div>
              ))
            ) : (
              <div className="col-12 text-center text-light mt-5">
                <h3>No Products Found!</h3>
                <p>Try another search or filter.</p>
              </div>
            )}
          </div>

          {/* About Creatine Section */}
          <h1 style={{ color: "#ff5722" }} className="text-center">About Creatine</h1>
          <p className="fs-5">
            Creatine monohydrate is a well-studied supplement used in
            sports nutrition research. Its effects and suitability vary
            between individuals. Consult a qualified healthcare
            professional before using supplements, particularly if you
            have a medical condition or take medication.
          </p>
          <h3 className="mt-5">Main Benefits</h3>
          <ul className="fs-5">
            <li> <span style={{ color: "#ff5722" }}>Strength and power:</span>
              It may support performance during repeated,
              high-intensity exercise.
            </li>
            <li> <span style={{ color: "#ff5722" }}> Muscle growth:</span>
              Research suggests it may support training-related
              improvements when combined with resistance training.
            </li>
            <li> <span style={{ color: "#ff5722" }}>Training volume:</span>
              It may help support repeated exercise performance.
            </li>
            <li><span style={{ color: "#ff5722" }}>Individual differences:</span>
              Responses to supplementation can vary between people.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Creatine;