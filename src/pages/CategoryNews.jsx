import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/homelayout/NewsCard';

const CategoryNews = () => {
    const { id } = useParams()
    const data = useLoaderData()
    const [categoryNews, setCategoryNews] = useState([])
    // console.log(id, data)

    useEffect(() => {
        if (id == 0) {
            setCategoryNews(data)
        }
        else if (id == 1) {
            const filteredData = data.filter(d => d.others.is_today_pick == true)
            setCategoryNews(filteredData)
            // console.log(filteredData)
        }
        else {
            const filteredData = data.filter(d => d.category_id == id)
            setCategoryNews(filteredData)
            console.log(filteredData)
        }

        // console.log(id, categoryNews)
    }, [data, id])

    return (
        <div>
            <h2 className='font-bold mb-5'>Total {categoryNews.length} news found</h2>

            <div className="grid grid-cols-1 gap-5">
                {
                    categoryNews.map(news => <NewsCard key={news.id} news={news} />)
                }
            </div>
        </div>
    );
};

export default CategoryNews;