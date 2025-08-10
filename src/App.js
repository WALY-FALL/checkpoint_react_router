
import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieDetails from './MovieDetails';

import MovieList from './MovieList';


function App() {
  return (

    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
       </Routes>
      </BrowserRouter>
      <MovieList/>
    </div>
   
  );
}

export default App;
