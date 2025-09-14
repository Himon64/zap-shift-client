import React from 'react';
import logo1 from '../../../assets/brands/casio.png'
import logo2 from '../../../assets/brands/amazon.png'
import logo3 from '../../../assets/brands/moonstar.png'
import logo4 from '../../../assets/brands/start.png'
import logo5 from '../../../assets/brands/start-people 1.png'
import logo6 from '../../../assets/brands/randstad.png'
import Marquee from 'react-fast-marquee';

const logos = [logo1,logo2,logo3,logo4,logo5,logo6];

const ClientLogosMarquee = () => {
    return (
        <div>
            <h1 className='text-3xl font-extrabold text-center'>We've helped thousands of sales teams</h1>
            <div className='my-10 max-w-6xl mx-auto'>
                <Marquee pauseOnHover={true}>
                    {
                        logos.map((logo,index) => <div key={index} className='mx-24 flex items-center' >
                            <img src={logo} alt="" className='h-6' />
                        </div>)
                    }
                </Marquee>
            </div>
        </div>
    );
};

export default ClientLogosMarquee;