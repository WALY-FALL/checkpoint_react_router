// Filter.js
import React from "react";

const Filter = ({ titleFilter, ratingFilter, setTitleFilter, setRatingFilter }) => {

    return (
    <div style={{ margin: "1rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
      <input
        type="text"
        placeholder="Rechercher par titre"
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Note minimale"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(e.target.value)}
        min="0"
        max="10"
      />
    </div>
  );
};

export default Filter;
