import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h3 className='font-bold mb-5 text-xl'>Find Us On</h3>
            <div className="join join-vertical w-full">
                <button className="btn join-item bg-base-100 text-accent justify-start">
                    <FaFacebook /> Facebook
                    </button>
                <button className="btn join-item bg-base-100 text-accent justify-start">
                    <FaTwitter /> Twitter
                    </button>
                <button className="btn join-item bg-base-100 text-accent justify-start">
                    <FaInstagram /> Instagram
                    </button>
            </div>
        </div>
    );
};

export default FindUs;