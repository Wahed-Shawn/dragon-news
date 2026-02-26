import React from 'react';
import { FaRegBookmark, FaShareAlt, FaEye, FaStar, FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
  const { id, title, author, details, image_url, total_view, rating, tags } = news;

  // Function to truncate long text for the preview
  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200 mb-6 overflow-hidden">
      {/* 1. Header: Author Info and Actions */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold">{author.name}</h4>
            <p className="text-xs opacity-60">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex gap-2 text-xl opacity-70">
          <button className="btn btn-ghost btn-xs sm:btn-sm px-1"><FaRegBookmark /></button>
          <button className="btn btn-ghost btn-xs sm:btn-sm px-1"><FaShareAlt /></button>
        </div>
      </div>

      {/* 2. Title Section */}
      <div className="px-4 py-3">
        <h2 className="card-title text-xl md:text-2xl font-bold leading-tight hover:text-primary cursor-pointer transition-colors">
          {title}
        </h2>
      </div>

      {/* 3. Featured Image */}
      <figure className="px-4">
        <img
          src={image_url}
          alt="Thumbnail"
          className="w-full h-64 object-cover rounded-lg"
        />
      </figure>

      {/* 4. Content & Tags */}
      <div className="card-body p-4">
        {/* Tags cloud */}
        <div className="flex flex-wrap gap-1 mb-2">
          <span className="text-xs font-semibold opacity-50 mr-1">Tags:</span>
          {tags.map((tag, index) => (
            <span key={index} className="text-xs text-blue-600 capitalize">
              {tag}{index < tags.length - 1 ? ',' : ''}
            </span>
          ))}
        </div>

        <p className="text-base-content/70 text-sm leading-relaxed">
          {truncateText(details, 280)}
        </p>

        <div className="card-actions mt-2">
          <Link to={`/news-details/${id}`} className="btn btn-link p-0 h-auto text-orange-500 font-bold no-underline hover:underline">
            Read More
          </Link>
        </div>

        <hr className="my-2 opacity-10" />

        {/* 5. Footer: Ratings and Views */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => (
                i < rating.number ? <FaStar key={i} /> : <FaRegStar key={i} />
              ))}
            </div>
            <span className="font-medium text-sm">{rating.number.toFixed(1)}</span>
          </div>

          <div className="flex items-center gap-2 opacity-70">
            <FaEye />
            <span className="text-sm font-medium">{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;