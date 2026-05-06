import React from "react";
import "./CategoryCircle.css";

export default function CategoryCircle({ image, label }) {
  return (
    <div className="category-circle">
      <img src={image} alt={label} className="category-circle__image" />
    </div>
  );
}