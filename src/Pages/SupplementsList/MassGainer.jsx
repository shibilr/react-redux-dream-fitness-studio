import "./Card.css";
import { useState } from "react";
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card, Form, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import Swal from 'sweetalert2';

function MassGainer() {

  const dispatch = useDispatch();

  // Search and Filter States
  const [searchText, setSearchText] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  // Product Details
  const activities = [
    {
      id: 1,
      amount: 1250,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2021/12/NB-AVT-1003-10-01.jpg",
      title: "Mass Gainer(2kg)",
      by: "Avvatar",
      button: "Add to cart",
      star: 5
    },
    {
      id: 2,
      amount: 1350,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2023/10/NB-ABS-1013-04-01.jpg",
      title: "Mass Gainer(2kg)",
      by: "Absolute Nutrition",
      button: "Add to cart",
      star: 4
    },
    {
      id: 3,
      amount: 1450,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2020/07/NB-MBZ-1031-02-01.jpg",
      title: "Mass Gainer(3kg)",
      by: "MuscleBlaze",
      button: "Add to cart",
      star: 5
    },
    {
      id: 4,
      amount: 1500,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-9889-featured_image-GNC_Weight_Gainer_Powder__299_Kg_66_Lb_Vanilla.jpg",
      title: "Mass Gainer(3kg)",
      by: "GNC",
      button: "Add to cart",
      star: 4
    },
    {
      id: 5,
      amount: 1299,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2023/03/NB-MUT-1057-02-01.jpg",
      title: "Mass Gainer(2kg)",
      by: "MuscleTech",
      button: "Add to cart",
      star: 5
    },
    {
      id: 6,
      amount: 1244,
      img: "https://th.bing.com/th/id/OPAC.3vCLj2MLdhtbfg474C474?w=474&h=474&qlt=100&o=5&dpr=1.3&pid=21.1",
      title: "Mass Gainer(2kg)",
      by: "Nutrition Planet",
      button: "Add to cart",
      star: 4
    },
    {
      id: 7,
      amount: 1300,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NAK-1005-04-1797247075.jpg",
      title: "Mass Gainer(1kg)",
      by: "Nakpro",
      button: "Add to cart",
      star: 5
    },
    {
      id: 8,
      amount: 1399,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2023/09/NB-AVT-1001-02-01.jpg",
      title: "Mass Gainer(1kg)",
      by: "Avvatar",
      button: "Add to cart",
      star: 3
    },
    {
      id: 9,
      amount: 1699,
      img: "https://th.bing.com/th/id/OPAC.MoKE2FmDdkN9dw474C474?w=474&h=474&qlt=100&o=5&dpr=1.3&pid=21.1",
      title: "Mass Gainer(3kg)",
      by: "Promise Proven",
      button: "Add to cart",
      star: 4
    },
    {
      id: 10,
      amount: 1450,
      img: "https://th.bing.com/th/id/OPAC.5SSZAwEHVNsSbw474C474?w=474&h=474&qlt=100&o=5&dpr=1.3&pid=21.1",
      title: "Mass Gainer(3kg)",
      by: "PowerLift",
      button: "Add to cart",
      star: 5
    },
    {
      id: 11,
      amount: 1250,
      img: "https://th.bing.com/th/id/OPAC.clqShbI7YrtSZg474C474?w=474&h=474&qlt=100&o=5&dpr=1.3&pid=21.1",
      title: "Mass Gainer(3kg)",
      by: "Nutricost",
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
      id: `massgainer-${activity.id}`,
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
      <div style={{ backgroundColor: "#0b0b0b" }} className="flex-grow-1 text-light">
        <h1 className="text-center pt-5">Mass Gainer</h1>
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

            {/* Clear Filter */}
            <div className="col-md-2 mb-3">
              <Button variant="danger" className="w-100" onClick={() => {
                setSearchText("");
                setSelectedBrand("All");
                setPriceRange("All");
              }} >Clear
              </Button>
            </div>
          </div>
          {/* Product Cards */}
          <div className="row">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity) => (
                <div className="col-lg-3 mb-4" key={activity.id} >
                  <Card style={{ width: '18rem' }} className="program-card">
                    <Card.Img variant="top" src={activity.img} />
                    <Card.Body className="text-center">
                      <Card.Title> Product: {activity.title}</Card.Title>
                      <Card.Text className="fs-5">By: {activity.by}</Card.Text>
                      {/* Star Rating */}
                      <div className="text-light d-flex align-items-center justify-content-center gap-1">
                        <p><FontAwesomeIcon icon={faStar} className="mt-1" /> {activity.star}</p>
                      </div>
                      {/* Product Price */}
                      <h4 className="text-light"><span className="text-success"> &#8377;</span> {activity.amount}</h4>

                      {/* Add to Cart */}
                      <button className="join-btn" onClick={() => handleAddToCart(activity)}> {activity.button}</button>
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

          {/* About Mass Gainer */}
          <h1 style={{ color: "#ff5722" }} className="text-center"> About Mass Gainer</h1>
          <p className="fs-5">
            Mass gainers are powdered nutrition products that typically
            contain carbohydrates, protein, and sometimes fats.
            Their nutritional content varies by product. They may be
            convenient for some people, but they are not essential,
            and ordinary foods can also provide energy and nutrients.
            Check the product label for ingredients and serving information.
          </p>

          <h3 style={{ color: "#ff5722" }} className="mt-5"> Benefits</h3>
          <ul className="fs-5">
            <li>Convenient source of carbohydrates and protein. </li>
            <li> Can supplement an individual's usual food intake. </li>
            <li> Easy to prepare when following the product instructions. </li>
          </ul>
          <h3 style={{ color: "#ff5722" }} className="mt-5"> Drawbacks </h3>
          <ul className="fs-5">
            <li> Some products contain substantial added sugar.</li>
            <li> Certain ingredients may cause digestive discomfort. </li>
            <li> They are not necessary when nutritional needs are met through food.</li>
          </ul>
        </div>
      </div>
    </div>
  );

}

export default MassGainer;