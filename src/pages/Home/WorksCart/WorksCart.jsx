import React from "react";
import logo from '../../../assets/banner/bookingIcon.png'

const WorksCart = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-center my-5">How it Works</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-5">
        <div data-aos="fade-up"
            data-aos-easing="linear"
            data-aos-duration="1500"
         className=" card bg-base-100  shadow-sm">
          <div className="card-body">
            <h2 className="card-title"><img src={logo} alt="" /></h2>
            <h2 className="card-title">Booking Pick & Drop</h2>
            <p>
              From personal packages to business shipments — we deliver on time, every time.
            </p>
          </div>
        </div>
        <div data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
         className="card bg-base-100  shadow-sm">
          <div className="card-body">
            <h2 className="card-title"><img src={logo} alt="" /></h2>
            <h2 className="card-title">Cash On Delivery</h2>
            <p>
              A payment method where a customer pays for goods at the time they are delivered, rather than in advance. 
            </p>
          </div>
        </div>
        <div data-aos="fade-up"
            data-aos-easing="linear"
            data-aos-duration="1500"
         className="card bg-base-100  shadow-sm">
          <div className="card-body">
            <h2 className="card-title"><img src={logo} alt="" /></h2>
            <h2 className="card-title">Delivery Hub</h2>
            <p>
             A delivery hub is a strategically located center in a distribution network where goods are gathered, sorted, stored, and transferred to other locations or directly to customers.
            </p>
          </div>
        </div>
        <div data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
         className="card bg-base-100  shadow-sm">
          <div className="card-body">
            <h2 className="card-title"><img src={logo} alt="" /></h2>
            <h2 className="card-title">Booking SME & Corporate</h2>
            <p>
              Corporate fares, unlike standard ticket rates, are special rates offered to organisations or institutions based on their travel needs and frequency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorksCart;
