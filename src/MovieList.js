//import React from 'react';
import React, { useState } from "react";
import movies from './movies';
import MovieCard from './MovieCard'; // ici, le fichier du composant
import './App.css';
//import Filter from './Filter.js';

/*const MovieList = () => {

    // États pour les filtres
    const [titleFilter, setTitleFilter] = useState("");
    const [ratingFilter, setRatingFilter] = useState(0);
  
    // Convertir note en nombre pour comparaison
    const parseRating = (rating) => {
      // rating est par exemple '★ 8.8' → on extrait le nombre
      const parsed = parseFloat(rating.replace(/[^\d.]/g, ""));
      return isNaN(parsed) ? 0 : parsed;
    };
  
    // Filtrage
    const filteredCards = movies.filter((movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      parseRating(movie.rating) >= ratingFilter
    );
    console.log("recherche:", searchTitle);
  return (
    <div>*/
       
          /*<Filter
        titleFilter={titleFilter}
        ratingFilter={ratingFilter}
        setTitleFilter={setTitleFilter}
        setRatingFilter={setRatingFilter}
      />

      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '1rem',
      padding: '2rem'
    }}>
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          posterUrl={movie.posterUrl}
          description={movie.description}
          rating={movie.rating}
        />
      ))}
    </div>
 

    </div>
     );
    
};

export default MovieList;*/



/*const MovieList = () => {
  const [searchTitle, setSearchTitle] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

    // Convertir note en nombre pour comparaison
    const parseRating = (rating) => {
      // rating est par exemple '★ 8.8' → on extrait le nombre
      const parsed = parseFloat(rating.replace(/[^\d.]/g, ""));
      return isNaN(parsed) ? 0 : parsed;
    };
  

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTitle.toLowerCase())
  );

  return (
    <div>*/
  
      /*<input
        type="text"
        placeholder="Rechercher un film..."
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
        style={{
          padding: '0.5rem',
          fontSize: '1rem',
          margin: '1rem auto',
          display: 'block',
          width: '300px'
        }}
      />*/

      /*<div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem'
      }}>
        {filteredMovies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;*/



/*const MovieList = () => {
  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState("");

  // Filtrage par titre et rating
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
    movie.rating.toLowerCase().includes(searchRating.toLowerCase())
  );

  return (
    <div>
    <div style={{
  display: 'flex',
  justifyContent: 'center',
  gap: '1rem',
  marginTop: '1rem'
}}>
  <input
    type="text"
    placeholder="Rechercher par titre..."
    value={searchTitle}
    onChange={(e) => setSearchTitle(e.target.value)}
    style={{
      padding: '0.5rem',
      fontSize: '1rem',
      width: '250px'
    }}
  />

  <input
    type="text"
    placeholder="Rechercher par note (ex: 8.8)"
    value={searchRating}
    onChange={(e) => setSearchRating(e.target.value)}
    style={{
      padding: '0.5rem',
      fontSize: '1rem',
      width: '250px'
    }}
  />
</div>


      
      {filteredMovies.length === 0 && (
        <p style={{ textAlign: 'center' }}>Aucun film trouvé.</p>
      )}

   
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem'
      }}>
        {filteredMovies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;*/



const MovieList = () => {
  const [moviesList, setMoviesList] = useState(movies);
  const [searchTitle, setSearchTitle] = useState('');
  const [searchRating, setSearchRating] = useState('');

  // Nouvel état pour les champs du formulaire d'ajout
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterUrl: '',
    rating: ''
  });

  // Mise à jour d’un champ du nouveau film
  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  // Ajouter un film à la liste
  const handleAddMovie = () => {
    // Vérification simple : tous les champs doivent être remplis
    if (!newMovie.title || !newMovie.description || !newMovie.posterUrl || !newMovie.rating) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    setMoviesList([...MovieList, newMovie]); // ajouter le nouveau film
    setNewMovie({ title: '', description: '', posterUrl: '', rating: '' }); // reset du formulaire
  };

  // Filtrage par titre et rating
  const filteredMovies = moviesList.filter(movie =>
    movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
    movie.rating.toLowerCase().includes(searchRating.toLowerCase())
  );

  return (
    <div>

      {/* === FILTRES === */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginTop: '1rem'
      }}>
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          style={{ padding: '0.5rem', fontSize: '1rem', width: '250px' }}
        />
        <input
          type="text"
          placeholder="Rechercher par note (ex: 8.8)"
          value={searchRating}
          onChange={(e) => setSearchRating(e.target.value)}
          style={{ padding: '0.5rem', fontSize: '1rem', width: '250px' }}
        />
      </div>

      {/* === FORMULAIRE D'AJOUT === */}
      <div style={{
        marginTop: '2rem',
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <input
          type="text"
          name="title"
          placeholder="Titre du film"
          value={newMovie.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
        />
        <input
          type="text"
          name="posterUrl"
          placeholder="URL de l’image"
          value={newMovie.posterUrl}
          onChange={handleChange}
        />
        <input
          type="text"
          name="rating"
          placeholder="Note (ex: ★ 9.2)"
          value={newMovie.rating}
          onChange={handleChange}
        />
        <button onClick={handleAddMovie}>Ajouter</button>
      </div>

      {/* === AUCUN RÉSULTAT === */}
      {filteredMovies.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>Aucun film trouvé.</p>
      )}

      {/* === AFFICHAGE DES FILMS === */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '1rem',
        padding: '2rem'
      }}>
        {filteredMovies.map((movie, idx) => (
          <MovieCard key={idx} index={idx} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;



