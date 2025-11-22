import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Authors() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1337/api/authors?populate=*")
      .then((res) => res.json())
      .then((json) => setAuthors(json.data));
  }, []);

  return (
    <div className="container">
      <h1 className="page-title">Authors</h1>

      <div className="item-list">
        {authors.map((author) => (
          <div key={author.id} className="item-card">
            <Link
              to={`/authors/${author.documentId}`}
              className="item-link"
            >
              {author.Name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
