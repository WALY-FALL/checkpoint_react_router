// src/MovieDetails.js
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import movies from "./movies";

const toEmbedUrl = (url) => {
  if (!url) return "";
  // YouTube common patterns -> produce embed URL
  try {
    const u = new URL(url);
    // youtube.com/watch?v=ID
    if (u.hostname.includes("youtube.com")) {
      const vid = u.searchParams.get("v");
      if (vid) return `https://www.youtube.com/embed/${vid}`;
    }
    // youtu.be/ID
    if (u.hostname === "youtu.be") {
      const vid = u.pathname.slice(1);
      if (vid) return `https://www.youtube.com/embed/${vid}`;
    }
  } catch (e) {
    // If not a valid URL, assume user passed an embed-ready path already:
  }
  // fallback: return original (works if already an embed URL)
  return url;
};

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // id from URL is string; convert to number if your movie ids are numbers
  const movie = movies.find(m => String(m.id) === id);

  if (!movie) {
    return (
      <div style={{ padding: 20 }}>
        <p>Movie not found.</p>
        <button onClick={() => navigate(-1)}>Go back</button>
        <br />
        <Link to="/">Back to list</Link>
      </div>
    );
  }

  const embedUrl = toEmbedUrl(movie.trailer);

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">← Back to list</Link>
      <h1>{movie.title}</h1>
      <img src={movie.image} alt={movie.title} style={{ width: 320, height: 180, objectFit: "cover" }} />
      <p><strong>Rating:</strong> {movie.rating}</p>
      <h3>Description</h3>
      <p>{movie.description}</p>

      {embedUrl ? (
        <div style={{ marginTop: 20 }}>
          <h3>Trailer</h3>
          <div style={{ position: "relative", paddingTop: "56.25%" /* 16:9 */ }}>
            <iframe
              title={`${movie.title} trailer`}
              src={embedUrl}
              style={{
                position: "absolute",
                top: 0, left: 0, width: "100%", height: "100%"
              }}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      ) : (
        <p>No trailer available.</p>
      )}
    </div>
  );
};

export default MovieDetails;
