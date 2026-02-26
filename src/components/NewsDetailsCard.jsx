import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    const{title,image_url,details,category_id} = news
    // console.log(news)
    return (
        <div className='p-7 border border-base-300 rounded-lg'>
            <div className="h-[25.5rem]">
                <img src={image_url} className='rounded-sm h-full w-full object-center object-cover'/>
            </div>
            <h1 className='mt-5 mb-2 text-xl font-bold text-primary'>{title}</h1>
            <p className='text-[#706F6F]'>{details}</p>
            <Link to={`/category/${category_id}`} className='btn bg-secondary text-white mt-8'>All news in this category</Link>
        </div>
    );
};

export default NewsDetailsCard;