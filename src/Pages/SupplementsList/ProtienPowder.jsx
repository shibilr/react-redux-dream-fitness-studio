import React, { useState } from 'react';
import "./Card.css";
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Card, Form, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import Swal from 'sweetalert2';

function Preworkout() {

  const dispatch = useDispatch();

  // Search and filter states
  const [searchText, setSearchText] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const activities = [
    {
      id: 1,
      amount: 1200,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NUT-1061-05-1789625914.png",
      title: "Protein Powder",
      by: "NutraBay",
      button: "Add to cart",
      star: 5
    },
    {
      id: 2,
      amount: 1350,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NUT-1064-03-1758997762.jpg",
      title: "Protein Powder",
      by: "NutraBay",
      button: "Add to cart",
      star: 4
    },
    {
      id: 3,
      amount: 1400,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2020/02/NB-ABS-1020-04-01.jpg",
      title: "Protein Powder",
      by: "Absolute Nutrition",
      button: "Add to cart",
      star: 5
    },
    {
      id: 4,
      amount: 1250,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NAK-1005-04-1797247075.jpg",
      title: "Protein Powder",
      by: "Nakpro",
      button: "Add to cart",
      star: 4
    },
    {
      id: 5,
      amount: 1500,
      img: "https://nz.musashi.com/cdn/shop/files/HIGHPROTEINVANILLA2kg.jpg?v=1724894641&width=1066",
      title: "Protein Powder",
      by: "MUSASHI",
      button: "Add to cart",
      star: 5
    },
    {
      id: 6,
      amount: 1550,
      img: "https://img5.hkrtcdn.com/27451/prd_2745004-MuscleBlaze-100-Whey-Protein-Supplement-Powder-with-Digestive-Enzyme-4.4-lb-57-Servings-Rich-Milk-Chocolate_o.jpg",
      title: "Protein Powder",
      by: "Muscle Blaze",
      button: "Add to cart",
      star: 4
    },
    {
      id: 7,
      amount: 1250,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-MYP-1013-48-1792740440.png",
      title: "Protein Powder",
      by: "My Protein",
      button: "Add to cart",
      star: 5
    },
    {
      id: 8,
      amount: 1450,
      img: "https://cdn.nutrabay.com/wp-content/uploads/2023/09/NB-AVT-1001-22-01.jpg",
      title: "Protein Powder",
      by: "Avvatar",
      button: "Add to cart",
      star: 3
    },
    {
      id: 9,
      amount: 1500,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/variant-1415-featured_image-Labrada_Turbo_Whey___2kg_Chocolate.jpg",
      title: "Protein Powder",
      by: "Labrada",
      button: "Add to cart",
      star: 4
    },
    {
      id: 10,
      amount: 1250,
      img: "https://cdn2.nutrabay.com/uploads/variant/images/featured_image-NB-NAK-1010-01-1797247356.jpg",
      title: "Protein Powder",
      by: "Nakpro",
      button: "Add to cart",
      star: 5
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
      id: `proteinpowder-${activity.id}`,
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

  // Clear filters
  const handleClearFilters = () => {
    setSearchText("");
    setSelectedBrand("All");
    setPriceRange("All");
  };

  return (

    <div className='d-flex flex-column min-vh-100'>

      <div
        style={{ backgroundColor: "#0b0b0b" }}
        className='flex-grow-1 text-light'
      >

        <h1 className='text-center pt-5'>
          Protein Powder
        </h1>

        <div className='container'>

          {/* Search and Filter Section */}

          <div className="row my-5 g-3">

            {/* Search */}

            <div className="col-lg-4">

              <Form.Control
                type="text"
                placeholder="Search product or brand..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

            </div>

            {/* Brand Filter */}

            <div className="col-lg-3">

              <Form.Select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >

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

              <Form.Select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >

                <option value="All">All Prices</option>
                <option value="below1000">Below ₹1000</option>
                <option value="1000-1300">₹1000 - ₹1300</option>
                <option value="1301-1500">₹1301 - ₹1500</option>
                <option value="above1500">Above ₹1500</option>

              </Form.Select>

            </div>

            {/* Clear Filters */}

            <div className="col-lg-2">

              <Button
                variant="danger"
                className="w-100"
                onClick={handleClearFilters}
              >
                Clear
              </Button>

            </div>

          </div>

          {/* Product Cards */}

          <div className="row g-4">

            {filteredActivities.length > 0 ? (

              filteredActivities.map((activity) => (

                <div className='col-lg-3 col-md-6' key={activity.id}>

                  <Card
                    style={{ width: '18rem' }}
                    className='program-card'
                  >

                    <Card.Img
                      variant="top"
                      src={activity.img}
                    />

                    <Card.Body className='text-center'>

                      <Card.Title>
                        Product: {activity.title}
                      </Card.Title>

                      <Card.Text className='fs-5'>
                        By: {activity.by}
                      </Card.Text>

                      <div className='text-light d-flex align-items-center justify-content-center gap-1'>

                        <p>
                          <FontAwesomeIcon
                            icon={faStar}
                            className='mt-1'
                          />
                          {activity.star}
                        </p>

                      </div>

                      <h4 className='text-light'>
                        <span className='text-success'>
                          &#8377;
                        </span>
                        {" "}{activity.amount}
                      </h4>

                      <button
                        className="join-btn"
                        onClick={() => handleAddToCart(activity)}
                      >
                        {activity.button}
                      </button>

                    </Card.Body>

                  </Card>

                </div>

              ))

            ) : (

              <h3 className="text-center text-warning my-5">
                No Products Found!
              </h3>

            )}

          </div>

          {/* About Protein Powder */}

          <h1
            style={{ color: "#ff5722" }}
            className="text-center mt-5"
          >
            About Protein Powder
          </h1>

          <p className="fs-5">
            Protein is an essential nutrient needed for normal growth,
            development, and body functions. It is found in foods such
            as eggs, milk, fish, beans, lentils, and nuts. Protein
            powders are products made from different protein sources,
            including dairy and plants.
          </p>

          <h3
            style={{ color: "#ff5722" }}
            className="mt-5"
          >
            Protein Information
          </h3>

          <ul className="fs-5">
            <li>
              Protein helps the body build and maintain muscles and
              other tissues.
            </li>

            <li>
              It is also needed to produce enzymes, hormones, and
              other important substances.
            </li>

            <li>
              Protein can be obtained from a variety of everyday foods.
            </li>
          </ul>

          <h3
            style={{ color: "#ff5722" }}
            className="mt-5"
          >
            Types of Protein
          </h3>

          <ul className='fs-5'>
            <li>
              Whey: A milk-derived protein.
            </li>

            <li>
              Casein: Another milk-derived protein.
            </li>

            <li>
              Soy: A plant-based protein.
            </li>

            <li>
              Pea: A plant-based protein.
            </li>
          </ul>

        </div>

      </div>

    </div>

  );
}

export default Preworkout;