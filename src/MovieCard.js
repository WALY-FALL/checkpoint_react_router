import React from 'react';
import './App.css';
import { Link } from "react-router-dom";



// ici, on attend les props (title, posterUrl, description, rating)
const MovieCard = ({ index,title, posterUrl, description, rating, year }) => {
  return (
    <div className='container'>
      <div className='container-image'>
        <img className='image' src={posterUrl} alt={title} />
        <button className='btn'>▶</button>
      </div>

      <div className='title'><br />
        <p><strong>{title}</strong></p>
        <p><strong>{description}</strong></p>
      </div><br />
      <Link to={`/movies/${index}`}>Voir détails</Link>

      <div className='rating'>
        <span className='span-rating'>{rating}</span>
        <span>{year}</span>
      </div>
    </div>
  );
};

export default MovieCard;
