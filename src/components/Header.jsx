import React from 'react';
import logoImg from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex flex-col justify-center items-center gap-3'>
            <img src={logoImg} className='w-[26rem]'/>
            <p className='text-accent'>Journalism Without Fear or Favour</p>
            <p className='text-accent font-semibold'>
                {format(new Date(),'EEEE, MMMM dd, yyy')}
            </p>
        </div>
    );
};

export default Header;