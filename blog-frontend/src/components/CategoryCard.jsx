import React from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  // support either shape: category.attributes?.Name or category.Name
  const name = category?.attributes?.Name ?? category?.Name;
  const id = category?.attributes?.documentId ?? category?.documentId ?? category?.id;

  return (
    <Link to={`/categories/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="card">
        <h3>{name}</h3>
      </div>
    </Link>
  );
}
