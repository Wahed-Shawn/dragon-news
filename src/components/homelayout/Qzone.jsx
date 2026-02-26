import React from 'react';
import swimmingImg from '../../assets/swimming.png'
import classImg from '../../assets/class.png'
import playImg from '../../assets/playground.png'

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h3 className='font-bold mb-5'>Q-Zone</h3>
            <div className="space-y-5">
                <img src={swimmingImg} />
                <img src={classImg} />
                <img src={playImg} />
            </div>
        </div>
    );
};

export default Qzone;