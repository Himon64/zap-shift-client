import React from 'react';
import Banner from '../Banner/Banner';
import WorksCart from '../WorksCart/WorksCart';
import Services from '../Services/Services';
import ClientLogosMarquee from '../ClientLogosMarquee/ClientLogosMarquee';
import Benefits from '../Benefits/Benefits';
import BeMerchant from '../BeMerchant/BeMerchant';
import FAQuestions from '../FAQAskedQuestion/FAQuestions';
import SliderCard from '../SliderCard/SliderCard';
import Customers from '../SliderCard/Customers';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WorksCart></WorksCart>
            <Services></Services>
            <ClientLogosMarquee></ClientLogosMarquee>
            <Benefits></Benefits>
            <BeMerchant></BeMerchant>
            <Customers></Customers>
            <SliderCard></SliderCard>
            <FAQuestions></FAQuestions>
            
        </div>
    );
};

export default Home;