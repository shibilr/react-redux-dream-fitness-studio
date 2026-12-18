import React from 'react';
import './Home.css';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { selectMembership, cancelMembership } from '../redux/slices/membershipSlice';

function Membership() {
  const dispatch = useDispatch();
  // Get selected membership from Redux
  const selectedPlan = useSelector(
    (state) => state.membership.selectedPlan
  );

  // Membership plan details
  const plans = [
    {
      id: 1,
      name: "Silver",
      price: 599,
      originalPrice: 699,
      duration: "1 Month"
    },

    {
      id: 2,
      name: "Golden",
      price: 1499,
      originalPrice: 1799,
      duration: "3 Months"
    },

    {
      id: 3,
      name: "Platinum",
      price: 3999,
      originalPrice: 4999,
      duration: "1 Year"
    }
  ];

  // Select membership
  const handleSelectPlan = (plan) => {
    dispatch(selectMembership(plan));
    Swal.fire({
      title: "Membership Selected!",
      text: `${plan.name} plan selected successfully.`,
      icon: "success",
      showConfirmButton: false,
      timer: 1800,
      background: "#1c1c1c",
      color: "#ffffff"
    });
  };

  // Cancel selected membership
  const handleCancelPlan = () => {
    dispatch(cancelMembership());
    Swal.fire({
      title: "Selection Removed",
      text: "Your membership selection has been removed.",
      icon: "info",
      showConfirmButton: false,
      timer: 1800,
      background: "#1c1c1c",
      color: "#ffffff"
    });
  };

  return (
    <div className='d-flex flex-column min-vh-100' style={{ backgroundColor: "black" }}>
      <div className='container container-row mt-5 gap-4 text-light'>
        <h1 className='my-3 text-center'>
          Unlock <span style={{ color: "red" }}>
            Unlimited Fitness Access
          </span> with Dream
          <span style={{ color: "#ff5722" }}>
            {" "}Fitness Studio
          </span> Membership
        </h1>
        <img height={'100%'} width={'100%'} src="https://images.hdqwalls.com/wallpapers/fitness-gym-girl-nb.jpg" alt="Gym membership" />
        <h2 className='mt-5'>Choose your plan</h2>
        <hr />
        <div className='d-flex gap-3 '>
          {/* SILVER PLAN */}
          <div className='col-lg-4 program-card'>
            <div className='container mx-3 my-3'>
              <h3 style={{ color: "#ff5722" }}>
                🥈Silver
              </h3>
              <ul className='fs-5 my-3'>
                <li>Access to Gym Equipment</li>
                <li>Basic Workout Guidance</li>
                <li>Locker Room Access</li>
                <li>Cardio Training Facilities</li>
                <li>1-Month Membership</li>
              </ul>
              <hr />
              <h4>
                <span className='text-success'>&#8377; </span>
                <s>699</s>
                <span className='text-success'> 599</span>
              </h4>
              <Button variant="danger" className="mt-3" onClick={() => handleSelectPlan(plans[0])}>
                {selectedPlan?.id === 1
                  ? "Selected"
                  : "Choose Silver"}
              </Button>
            </div>
          </div>

          {/* GOLDEN PLAN */}
          <div className='program-card col-lg-4'>
            <div className='container mx-3 my-3'>
              <h3 style={{ color: "#ff5722" }}>
                🥇Golden
              </h3>
              <ul className='fs-5 my-3'>
                <li>All Silver Plan Benefits</li>
                <li>Personal Trainer Assistance</li>
                <li>Diet & Nutrition Guidance</li>
                <li>Group Fitness Classes</li>
                <li>3-Month Membership</li>
              </ul>
              <hr />
              <h4>
                <span className='text-success'>&#8377; </span>
                <s>1799</s>
                <span className='text-success'> 1499</span>
              </h4>
              <Button variant="danger" className="mt-3" onClick={() => handleSelectPlan(plans[1])}>
                {selectedPlan?.id === 2
                  ? "Selected"
                  : "Choose Golden"}
              </Button>
            </div>
          </div>

          {/* PLATINUM PLAN */}
          <div className='program-card col-lg-4'>
            <div className='container mx-3 my-3'>
              <h3 style={{ color: "#ff5722" }}>
                💎Platinum
              </h3>
              <ul className='fs-5 my-3'>
                <li>All Gold Plan Benefits</li>
                <li>Personal Dedicated Trainer</li>
                <li>Customized Workout Plans</li>
                <li>Personalized Diet Plans</li>
                <li>1-Year Membership</li>
              </ul>
              <hr />
              <h4>
                <span className='text-success'>&#8377; </span>
                <s>4999</s>
                <span className='text-success'> 3999</span>
              </h4>
              <Button variant="danger" className="mt-3" onClick={() => handleSelectPlan(plans[2])}>
                {selectedPlan?.id === 3
                  ? "Selected"
                  : "Choose Platinum"}
              </Button>
            </div>
          </div>
        </div>


        {/* SELECTED MEMBERSHIP DETAILS */}
        <div className='mt-5 mb-5'>
          {selectedPlan && (
            <div className='border border-danger rounded p-4'>
              <h3 className='text-success'>
                Your Selected Membership
              </h3>
              <hr />
              <h4>
                Plan: {selectedPlan.name}
              </h4>
              <h5>
                Duration: {selectedPlan.duration}
              </h5>
              <h5>
                Price: &#8377; {selectedPlan.price}
              </h5>
              <Button variant="outline-danger" className="mt-3" onClick={handleCancelPlan}> Remove Selection </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Membership;