import React from 'react';
import customer from '../../../assets/banner/customer-top.png'
const Customers = () => {
    return (
        <div className='text-center'>
            <img className='mx-auto' src={customer} alt="" />
            <h3 className='text-4xl font-extrabold my-5'>What our customers are sayings</h3>
            <p>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce <br></br> pain, and strengthen your body with ease!</p>
        </div>
    );
};

export default Customers;