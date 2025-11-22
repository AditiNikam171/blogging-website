import React from "react";
import { Link } from "react-router-dom";

export default function AuthorCard({ author }) {
  const name = author?.attributes?.Name ?? author?.Name;
  const id = author?.attributes?.documentId ?? author?.documentId ?? author?.id;

  return (
    <Link to={`/authors/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="card">
        <h3>{name}</h3>
        <p className="muted">
          { (author?.attributes?.Bio?.[0]?.children?.[0]?.text) ?? (author?.Bio?.[0]?.children?.[0]?.text) ?? "" }
        </p>
      </div>
    </Link>
  );
}
